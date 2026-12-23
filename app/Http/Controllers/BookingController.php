<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookingRequest;
use App\Models\Addon;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\Venue;
use App\Services\BookingService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class BookingController extends Controller
{
    /**
     * Menyimpan pengajuan booking dari customer.
     */
    public function store(
        StoreBookingRequest $request,
        BookingService $bookingService
    ): RedirectResponse {
        $data = $request->validated();

        DB::transaction(function () use (
            $data,
            $request,
            $bookingService
        ): void {
            // Ambil venue aktif dan kunci selama transaksi.
            $venue = Venue::query()
                ->published()
                ->whereKey($data['venue_id'])
                ->lockForUpdate()
                ->firstOrFail();

            // Ambil add-on yang dipilih customer.
            $addons = Addon::query()
                ->whereIn('id', $data['addon_ids'] ?? [])
                ->get();

            // Hitung harga berdasarkan data database.
            $snapshot = $bookingService->prepareBookingSnapshot(
                $venue,
                $addons
            );

            // Validasi kapasitas venue.
            $bookingService->assertGuestCountWithinCapacity(
                $venue,
                (int) $data['guest_count']
            );

            // Validasi jam operasional.
            $bookingService->assertWithinOperatingHours(
                $venue,
                $data['event_date'],
                $data['start_time'],
                $data['end_time']
            );

            // Validasi tanggal dan jam yang diblokir.
            $bookingService->assertNotBlocked(
                $venue,
                $data['event_date'],
                $data['start_time'],
                $data['end_time']
            );

            // Pastikan belum ada booking terkonfirmasi yang bentrok.
            $bookingService->assertNoConfirmedOverlap(
                $venue,
                $data['event_date'],
                $data['start_time'],
                $data['end_time']
            );

            // Buat booking baru.
            $booking = new Booking();

            $booking->fill([
                'user_id' => $request->user()->id,
                'venue_id' => $snapshot['venue_id'],
                'venue_name' => $snapshot['venue_name'],
                'event_category' => $data['event_category'],
                'event_date' => $data['event_date'],
                'start_time' => $data['start_time'],
                'end_time' => $data['end_time'],
                'guest_count' => $data['guest_count'],
                'notes' => $data['notes'] ?? null,
                'venue_price' => $snapshot['venue_price'],
                'addons_total' => $snapshot['addons_total'],
                'total_price' => $snapshot['total_price'],
            ]);

            // Buat kode booking dan status awal.
            $booking->forceFill([
                'booking_code' => 'EVB-'
                    .now()->format('Ymd')
                    .'-'
                    .Str::upper(Str::random(8)),
                'status' => Booking::STATUS_PENDING,
            ])->save();

            // Simpan snapshot add-on.
            foreach ($snapshot['addons'] as $addon) {
                $booking->addons()->attach($addon['addon_id'], [
                    'addon_name' => $addon['addon_name'],
                    'addon_price' => $addon['addon_price'],
                ]);
            }

            // Buat pembayaran dengan status belum dibayar.
            Payment::query()->create([
                'booking_id' => $booking->id,
                'amount' => $snapshot['total_price'],
                'status' => Payment::STATUS_UNPAID,
            ]);
        });

        return redirect()
            ->route('customer.dashboard')
            ->with(
                'success',
                'Pengajuan booking berhasil dikirim. Menunggu persetujuan admin.'
            );
    }
}
