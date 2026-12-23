<?php

namespace App\Services;

use App\Models\Addon;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\User;
use App\Models\Venue;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BookingService
{
    /**
     * Prepare the price and name snapshots that will be stored on a new
     * booking. All amounts are calculated here, on the server, from the
     * current catalogue values; later catalogue edits therefore cannot
     * rewrite an existing booking's history.
     *
     * @param  Collection<int, Addon>  $addons
     * @return array<string, mixed>
     */
    public function prepareBookingSnapshot(Venue $venue, Collection $addons): array
    {
        $this->assertAddonsSelectable($venue, $addons);

        $addonsTotal = '0.00';

        foreach ($addons as $addon) {
            $addonsTotal = $this->addMoney($addonsTotal, (string) $addon->price);
        }

        return [
            'venue_id' => $venue->id,
            'venue_name' => $venue->name,
            'venue_price' => (string) $venue->price,
            'addons_total' => $addonsTotal,
            'total_price' => $this->addMoney((string) $venue->price, $addonsTotal),
            'addons' => $addons->map(fn (Addon $addon): array => [
                'addon_id' => $addon->id,
                'addon_name' => $addon->name,
                'addon_price' => (string) $addon->price,
            ])->all(),
        ];
    }

    /**
     * @param  Collection<int, Addon>  $addons
     *
     * @throws ValidationException
     */
    public function assertAddonsSelectable(Venue $venue, Collection $addons): void
    {
        $ids = $addons->pluck('id');

        if ($ids->contains(null) || $ids->duplicates()->isNotEmpty()) {
            throw ValidationException::withMessages([
                'addon_ids' => 'Paket tambahan tidak boleh kosong atau dipilih lebih dari satu kali.',
            ]);
        }

        foreach ($addons as $addon) {
            if ($addon->venue_id !== $venue->id || ! $addon->is_active) {
                throw ValidationException::withMessages([
                    'addon_ids' => 'Paket tambahan harus aktif dan milik venue yang dipilih.',
                ]);
            }
        }
    }

    /**
     * @throws ValidationException
     */
    public function assertGuestCountWithinCapacity(Venue $venue, int $guestCount): void
    {
        if ($guestCount < 1 || $guestCount > $venue->capacity) {
            throw ValidationException::withMessages([
                'guest_count' => 'Jumlah tamu tidak boleh melebihi kapasitas venue.',
            ]);
        }
    }

    /**
     * @return Builder<Booking>
     */
    public function confirmedOverlapQuery(
        Venue $venue,
        string $eventDate,
        string $startTime,
        string $endTime,
        ?int $ignoreBookingId = null,
        bool $lock = false,
    ): Builder {
        return Booking::query()
            ->where('venue_id', $venue->id)
            ->whereDate('event_date', $eventDate)
            ->where('status', Booking::STATUS_CONFIRMED)
            ->when($ignoreBookingId !== null, fn (Builder $query) => $query->whereKeyNot($ignoreBookingId))
            ->where('start_time', '<', $this->normalizeTime($endTime))
            ->where('end_time', '>', $this->normalizeTime($startTime))
            ->when($lock, fn (Builder $query) => $query->lockForUpdate());
    }

    public function hasConfirmedOverlap(
        Venue $venue,
        string $eventDate,
        string $startTime,
        string $endTime,
        ?int $ignoreBookingId = null,
    ): bool {
        return $this->confirmedOverlapQuery(
            $venue,
            $eventDate,
            $startTime,
            $endTime,
            $ignoreBookingId,
        )->exists();
    }

    /**
     * @throws ValidationException
     */
    public function assertNoConfirmedOverlap(
        Venue $venue,
        string $eventDate,
        string $startTime,
        string $endTime,
        ?int $ignoreBookingId = null,
    ): void {
        if ($this->hasConfirmedOverlap($venue, $eventDate, $startTime, $endTime, $ignoreBookingId)) {
            throw ValidationException::withMessages([
                'event_date' => 'Jadwal tersebut sudah terkonfirmasi untuk booking lain.',
            ]);
        }
    }

    /**
     * @throws ValidationException
     */
    public function assertWithinOperatingHours(
        Venue $venue,
        string $eventDate,
        string $startTime,
        string $endTime,
    ): void {
        $dayOfWeek = Carbon::parse($eventDate)->dayOfWeek;

        $schedule = $venue->schedules()
            ->where('day_of_week', $dayOfWeek)
            ->first();

        if ($schedule === null || $schedule->is_closed || $schedule->open_time === null || $schedule->close_time === null) {
            throw ValidationException::withMessages([
                'event_date' => 'Venue tutup pada hari tersebut.',
            ]);
        }

        $start = $this->normalizeTime($startTime);
        $end = $this->normalizeTime($endTime);
        $open = $this->normalizeTime((string) $schedule->open_time);
        $close = $this->normalizeTime((string) $schedule->close_time);

        if ($start < $open || $end > $close) {
            throw ValidationException::withMessages([
                'start_time' => 'Waktu acara harus berada dalam jam operasional venue.',
            ]);
        }
    }

    /**
     * @throws ValidationException
     */
    public function assertNotBlocked(
        Venue $venue,
        string $eventDate,
        string $startTime,
        string $endTime,
    ): void {
        $blocked = $venue->blockedDates()
            ->whereDate('blocked_date', $eventDate)
            ->where(function ($query) use ($startTime, $endTime): void {
                $query->whereNull('start_time')
                    ->orWhere(function ($query) use ($startTime, $endTime): void {
                        $query->where('start_time', '<', $this->normalizeTime($endTime))
                            ->where('end_time', '>', $this->normalizeTime($startTime));
                    });
            })
            ->exists();

        if ($blocked) {
            throw ValidationException::withMessages([
                'event_date' => 'Tanggal atau jam tersebut diblokir oleh admin venue.',
            ]);
        }
    }

    /**
     * Approve a pending booking. The venue row is locked first, then the
     * booking row; every availability rule is re-validated only after the
     * locks are held so concurrent approvals for the same venue serialize.
     */
    public function approve(Booking $booking): Booking
    {
        return DB::transaction(function () use ($booking): Booking {
            $venue = Venue::query()
                ->whereKey($booking->venue_id)
                ->lockForUpdate()
                ->firstOrFail();

            $lockedBooking = Booking::query()
                ->whereKey($booking->id)
                ->lockForUpdate()
                ->firstOrFail();

            $this->assertBookingStatus(
                $lockedBooking,
                Booking::STATUS_PENDING,
                'Hanya booking pending yang dapat disetujui.'
            );

            $this->assertGuestCountWithinCapacity($venue, $lockedBooking->guest_count);
            $this->assertWithinOperatingHours(
                $venue,
                $lockedBooking->event_date->toDateString(),
                (string) $lockedBooking->start_time,
                (string) $lockedBooking->end_time,
            );
            $this->assertNotBlocked(
                $venue,
                $lockedBooking->event_date->toDateString(),
                (string) $lockedBooking->start_time,
                (string) $lockedBooking->end_time,
            );

            if ($this->confirmedOverlapQuery(
                $venue,
                $lockedBooking->event_date->toDateString(),
                (string) $lockedBooking->start_time,
                (string) $lockedBooking->end_time,
                $lockedBooking->id,
                lock: true,
            )->exists()) {
                throw ValidationException::withMessages([
                    'event_date' => 'Jadwal tersebut sudah terkonfirmasi untuk booking lain.',
                ]);
            }

            $lockedBooking->forceFill([
                'status' => Booking::STATUS_CONFIRMED,
            ])->save();

            return $lockedBooking;
        });
    }

    public function reject(Booking $booking): Booking
    {
        return DB::transaction(function () use ($booking): Booking {
            $lockedBooking = Booking::query()
                ->whereKey($booking->id)
                ->lockForUpdate()
                ->firstOrFail();

            $this->assertBookingStatus(
                $lockedBooking,
                Booking::STATUS_PENDING,
                'Hanya booking pending yang dapat ditolak.'
            );

            $lockedBooking->forceFill([
                'status' => Booking::STATUS_REJECTED,
            ])->save();

            $this->cancelUnpaidPayment($lockedBooking);

            return $lockedBooking;
        });
    }

    public function complete(Booking $booking): Booking
    {
        return DB::transaction(function () use ($booking): Booking {
            $lockedBooking = Booking::query()
                ->whereKey($booking->id)
                ->lockForUpdate()
                ->firstOrFail();

            $this->assertBookingStatus(
                $lockedBooking,
                Booking::STATUS_CONFIRMED,
                'Hanya booking confirmed yang dapat diselesaikan.'
            );

            $lockedBooking->forceFill([
                'status' => Booking::STATUS_COMPLETED,
            ])->save();

            return $lockedBooking;
        });
    }

    /**
     * Pending bookings are cancelled directly by their owner. Confirmed
     * bookings only record a cancellation request here; the booking stays
     * confirmed (and keeps its slot locked) until an admin reviews it.
     */
    public function cancelByCustomer(Booking $booking, User $customer, ?string $reason = null): Booking
    {
        return DB::transaction(function () use ($booking, $customer, $reason): Booking {
            $lockedBooking = Booking::query()
                ->whereKey($booking->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($lockedBooking->user_id !== $customer->id) {
                throw ValidationException::withMessages([
                    'booking' => 'Anda hanya dapat membatalkan booking milik Anda sendiri.',
                ]);
            }

            if ($lockedBooking->isPending()) {
                $lockedBooking->forceFill([
                    'status' => Booking::STATUS_CANCELLED,
                    'cancellation_requested_at' => Carbon::now(),
                    'cancellation_requested_by' => $customer->id,
                    'cancellation_reason' => $reason,
                    'cancelled_at' => Carbon::now(),
                    'cancelled_by' => $customer->id,
                ])->save();

                $this->cancelUnpaidPayment($lockedBooking);

                return $lockedBooking;
            }

            if ($lockedBooking->isConfirmed()) {
                if ($lockedBooking->hasPendingCancellationRequest()) {
                    throw ValidationException::withMessages([
                        'status' => 'Permintaan pembatalan booking ini sudah menunggu persetujuan admin.',
                    ]);
                }

                $lockedBooking->forceFill([
                    'cancellation_requested_at' => Carbon::now(),
                    'cancellation_requested_by' => $customer->id,
                    'cancellation_reason' => $reason,
                    'cancellation_reviewed_by' => null,
                    'cancellation_reviewed_at' => null,
                ])->save();

                return $lockedBooking;
            }

            throw ValidationException::withMessages([
                'status' => 'Booking dengan status ini tidak dapat dibatalkan.',
            ]);
        });
    }

    /**
     * Review a customer's cancellation request for a confirmed booking.
     * Approving a cancellation never refunds a paid payment implicitly:
     * a paid payment only becomes refunded after the on-site refund has
     * actually been processed and recorded by an admin.
     */
    public function reviewCancellation(Booking $booking, User $admin, bool $approve): Booking
    {
        return DB::transaction(function () use ($booking, $admin, $approve): Booking {
            $lockedBooking = Booking::query()
                ->whereKey($booking->id)
                ->lockForUpdate()
                ->firstOrFail();

            if (! $lockedBooking->isConfirmed() || ! $lockedBooking->hasPendingCancellationRequest()) {
                throw ValidationException::withMessages([
                    'status' => 'Tidak ada permintaan pembatalan yang menunggu review untuk booking ini.',
                ]);
            }

            if (! $approve) {
                $lockedBooking->forceFill([
                    'cancellation_reviewed_by' => $admin->id,
                    'cancellation_reviewed_at' => Carbon::now(),
                ])->save();

                return $lockedBooking;
            }

            $lockedBooking->forceFill([
                'status' => Booking::STATUS_CANCELLED,
                'cancellation_reviewed_by' => $admin->id,
                'cancellation_reviewed_at' => Carbon::now(),
                'cancelled_at' => Carbon::now(),
                'cancelled_by' => $admin->id,
            ])->save();

            $this->cancelUnpaidPayment($lockedBooking);

            return $lockedBooking;
        });
    }

    private function cancelUnpaidPayment(Booking $booking): void
    {
        $payment = Payment::query()
            ->where('booking_id', $booking->id)
            ->lockForUpdate()
            ->first();

        if ($payment !== null && $payment->isUnpaid()) {
            $payment->forceFill([
                'status' => Payment::STATUS_CANCELLED,
            ])->save();
        }
    }

    private function assertBookingStatus(Booking $booking, string $status, string $message): void
    {
        if ($booking->status !== $status) {
            throw ValidationException::withMessages([
                'status' => $message,
            ]);
        }
    }

    private function normalizeTime(string $time): string
    {
        return Carbon::parse($time)->format('H:i:s');
    }

    private function addMoney(string $first, string $second): string
    {
        if (function_exists('bcadd')) {
            return bcadd($first, $second, 2);
        }

        return number_format((float) $first + (float) $second, 2, '.', '');
    }
}
