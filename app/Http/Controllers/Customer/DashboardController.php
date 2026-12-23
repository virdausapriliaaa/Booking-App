<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $baseQuery = Booking::query()->where('user_id', $request->user()->id);

        $history = (clone $baseQuery)
            ->with('payment')
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Booking $booking): array => $this->bookingData($booking));

        return Inertia::render('Customer/Dashboard', [
            'summary' => [
                'total_bookings' => (clone $baseQuery)->count(),
                'pending' => (clone $baseQuery)->where('status', Booking::STATUS_PENDING)->count(),
                'confirmed' => (clone $baseQuery)->where('status', Booking::STATUS_CONFIRMED)->count(),
                'upcoming_confirmed' => (clone $baseQuery)
                    ->where('status', Booking::STATUS_CONFIRMED)
                    ->whereDate('event_date', '>=', now()->toDateString())
                    ->count(),
                'cancelled' => (clone $baseQuery)->where('status', Booking::STATUS_CANCELLED)->count(),
            ],
            'history' => $history,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function bookingData(Booking $booking): array
    {
        return [
            'id' => $booking->id,
            'booking_code' => $booking->booking_code,
            'venue_name' => $booking->venue_name,
            'event_category' => $booking->event_category,
            'event_date' => $booking->event_date->toDateString(),
            'start_time' => substr((string) $booking->start_time, 0, 8),
            'end_time' => substr((string) $booking->end_time, 0, 8),
            'guest_count' => $booking->guest_count,
            'total_price' => (string) $booking->total_price,
            'status' => $booking->status,
            'created_at' => $booking->created_at?->toDateString(),
            'payment' => $booking->payment ? [
                'status' => $booking->payment->status,
                'amount' => (string) $booking->payment->amount,
                'method' => $booking->payment->method,
            ] : null,
        ];
    }
}
