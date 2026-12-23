<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\ContactMessage;
use App\Models\Payment;
use App\Models\User;
use App\Models\Venue;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $recentBookings = Booking::query()
            ->with(['user:id,name,email', 'payment'])
            ->latest()
            ->take(8)
            ->get()
            ->map(fn (Booking $booking): array => [
                'id' => $booking->id,
                'booking_code' => $booking->booking_code,
                'venue_name' => $booking->venue_name,
                'customer_name' => $booking->user?->name,
                'customer_email' => $booking->user?->email,
                'event_date' => $booking->event_date->toDateString(),
                'total_price' => (string) $booking->total_price,
                'status' => $booking->status,
                'payment_status' => $booking->payment?->status,
            ]);

        return Inertia::render('Admin/Dashboard', [
            'summary' => [
                'total_venues' => Venue::query()->count(),
                'active_venues' => Venue::published()->count(),
                'total_customers' => User::query()->where('role', User::ROLE_CUSTOMER)->count(),
                'total_bookings' => Booking::query()->count(),
                'pending_bookings' => Booking::query()->where('status', Booking::STATUS_PENDING)->count(),
                'confirmed_bookings' => Booking::query()->where('status', Booking::STATUS_CONFIRMED)->count(),
                'rejected_bookings' => Booking::query()->where('status', Booking::STATUS_REJECTED)->count(),
                'completed_bookings' => Booking::query()->where('status', Booking::STATUS_COMPLETED)->count(),
                'cancelled_bookings' => Booking::query()->where('status', Booking::STATUS_CANCELLED)->count(),
                'recorded_payments_total' => (string) Payment::query()
                    ->where('status', Payment::STATUS_PAID)
                    ->sum('amount'),
                'unpaid_payments' => Payment::query()->where('status', Payment::STATUS_UNPAID)->count(),
                'unread_messages' => ContactMessage::query()->where('is_read', false)->count(),
            ],
            'recentBookings' => $recentBookings,
        ]);
    }
}
