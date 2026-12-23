<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Category;
use App\Models\Venue;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(Request $request): Response
    {
        $featuredVenues = Venue::published()
            ->with(['category', 'images', 'facilities'])
            ->latest()
            ->take(3)
            ->get()
            ->map(fn (Venue $venue): array => $this->venueCardData($venue));

        $categories = Category::where('is_active', true)
            ->withCount(['venues' => fn ($query) => $query->published()])
            ->orderBy('name')
            ->get()
            ->map(fn (Category $category): array => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'venues_count' => $category->venues_count,
            ]);

        return Inertia::render('Home', [
            'featuredVenues' => $featuredVenues,
            'categories' => $categories,
            'stats' => [
                'venues_count' => Venue::published()->count(),
                'categories_count' => $categories->count(),
                'upcoming_confirmed_bookings' => Booking::query()
                    ->where('status', Booking::STATUS_CONFIRMED)
                    ->whereDate('event_date', '>=', now()->toDateString())
                    ->count(),
            ],
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function venueCardData(Venue $venue): array
    {
        $primaryImage = $venue->images->firstWhere('is_primary', true);

        return [
            'id' => $venue->id,
            'name' => $venue->name,
            'slug' => $venue->slug,
            'location' => $venue->location,
            'price' => (string) $venue->price,
            'capacity' => $venue->capacity,
            'category' => $venue->category ? [
                'name' => $venue->category->name,
                'slug' => $venue->category->slug,
            ] : null,
            'primary_image_url' => $primaryImage
                ? Storage::disk('public')->url($primaryImage->path)
                : null,
            'facilities' => $venue->facilities->take(3)->map(fn ($facility): array => [
                'id' => $facility->id,
                'name' => $facility->name,
            ])->all(),
        ];
    }
}
