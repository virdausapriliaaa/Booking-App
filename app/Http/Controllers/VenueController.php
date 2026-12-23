<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Category;
use App\Models\Venue;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class VenueController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'search' => (string) $request->query('search', ''),
            'category' => (string) $request->query('category', ''),
            'location' => (string) $request->query('location', ''),
            'min_capacity' => (string) $request->query('min_capacity', ''),
            'min_price' => (string) $request->query('min_price', ''),
            'max_price' => (string) $request->query('max_price', ''),
            'sort' => (string) $request->query('sort', 'latest'),
        ];

        $venues = Venue::published()
            ->with(['category', 'images', 'facilities'])
            ->when($filters['search'] !== '', function ($query) use ($filters): void {
                $query->where(function ($query) use ($filters): void {
                    $query->where('name', 'like', '%'.$filters['search'].'%')
                        ->orWhere('location', 'like', '%'.$filters['search'].'%')
                        ->orWhere('address', 'like', '%'.$filters['search'].'%');
                });
            })
            ->when($filters['category'] !== '', function ($query) use ($filters): void {
                $query->whereHas('category', fn ($query) => $query->where('slug', $filters['category']));
            })
            ->when($filters['location'] !== '', fn ($query) => $query->where('location', $filters['location']))
            ->when(is_numeric($filters['min_capacity']), fn ($query) => $query->where('capacity', '>=', (int) $filters['min_capacity']))
            ->when(is_numeric($filters['min_price']), fn ($query) => $query->where('price', '>=', $filters['min_price']))
            ->when(is_numeric($filters['max_price']), fn ($query) => $query->where('price', '<=', $filters['max_price']))
            ->when($filters['sort'] === 'price_asc', fn ($query) => $query->orderBy('price'))
            ->when($filters['sort'] === 'price_desc', fn ($query) => $query->orderByDesc('price'))
            ->when($filters['sort'] === 'name_asc', fn ($query) => $query->orderBy('name'))
            ->when($filters['sort'] === 'name_desc', fn ($query) => $query->orderByDesc('name'))
            ->when($filters['sort'] === 'latest', fn ($query) => $query->latest())
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Venue $venue): array => $this->venueCardData($venue));

        return Inertia::render('Venues/Index', [
            'venues' => $venues,
            'filters' => $filters,
            'categories' => Category::where('is_active', true)
                ->withCount(['venues' => fn ($query) => $query->published()])
                ->orderBy('name')
                ->get(['id', 'name', 'slug']),
            'locations' => Venue::published()
                ->distinct()
                ->orderBy('location')
                ->pluck('location')
                ->values()
                ->all(),
        ]);
    }

    public function show(string $slug): Response
    {
        $venue = Venue::published()
            ->with([
                'category',
                'facilities',
                'images',
                'addons' => fn ($query) => $query->where('is_active', true)->orderBy('price'),
                'schedules' => fn ($query) => $query->orderBy('day_of_week'),
                'blockedDates' => fn ($query) => $query
                    ->whereDate('blocked_date', '>=', now()->toDateString())
                    ->orderBy('blocked_date')
                    ->limit(20),
            ])
            ->where('slug', $slug)
            ->firstOrFail();

        $bookedDates = $venue->bookings()
            ->where('status', Booking::STATUS_CONFIRMED)
            ->whereDate('event_date', '>=', now()->toDateString())
            ->orderBy('event_date')
            ->distinct()
            ->pluck('event_date')
            ->map(fn ($date): string => $date->toDateString())
            ->all();

        return Inertia::render('Venues/Show', [
            'venue' => [
                'id' => $venue->id,
                'name' => $venue->name,
                'slug' => $venue->slug,
                'description' => $venue->description,
                'address' => $venue->address,
                'location' => $venue->location,
                'price' => (string) $venue->price,
                'capacity' => $venue->capacity,
                'area' => $venue->area !== null ? (string) $venue->area : null,
                'category' => $venue->category ? [
                    'name' => $venue->category->name,
                    'slug' => $venue->category->slug,
                ] : null,
                'images' => $venue->images->map(fn ($image): array => [
                    'id' => $image->id,
                    'url' => Storage::disk('public')->url($image->path),
                    'alt_text' => $image->alt_text,
                    'is_primary' => (bool) $image->is_primary,
                ])->values()->all(),
                'facilities' => $venue->facilities->map(fn ($facility): array => [
                    'id' => $facility->id,
                    'name' => $facility->name,
                    'icon' => $facility->icon,
                ])->all(),
                'addons' => $venue->addons->map(fn ($addon): array => [
                    'id' => $addon->id,
                    'name' => $addon->name,
                    'description' => $addon->description,
                    'price' => (string) $addon->price,
                ])->all(),
                'schedules' => $venue->schedules->map(fn ($schedule): array => [
                    'day_of_week' => $schedule->day_of_week,
                    'open_time' => $schedule->open_time !== null ? substr((string) $schedule->open_time, 0, 8) : null,
                    'close_time' => $schedule->close_time !== null ? substr((string) $schedule->close_time, 0, 8) : null,
                    'is_closed' => (bool) $schedule->is_closed,
                ])->all(),
                'blocked_dates' => $venue->blockedDates->map(fn ($blocked): array => [
                    'id' => $blocked->id,
                    'date' => $blocked->blocked_date->toDateString(),
                    'start_time' => $blocked->start_time !== null ? substr((string) $blocked->start_time, 0, 8) : null,
                    'end_time' => $blocked->end_time !== null ? substr((string) $blocked->end_time, 0, 8) : null,
                    'reason' => $blocked->reason,
                ])->all(),
                'booked_dates' => $bookedDates,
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
