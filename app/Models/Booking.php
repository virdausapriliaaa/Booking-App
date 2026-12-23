<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Fillable([
    'user_id',
    'venue_id',
    'venue_name',
    'event_category',
    'event_date',
    'start_time',
    'end_time',
    'guest_count',
    'notes',
    'venue_price',
    'addons_total',
    'total_price',
])]
class Booking extends Model
{
    public const STATUS_PENDING = 'pending';

    public const STATUS_CONFIRMED = 'confirmed';

    public const STATUS_REJECTED = 'rejected';

    public const STATUS_CANCELLED = 'cancelled';

    public const STATUS_COMPLETED = 'completed';

    /**
     * @var array<int, string>
     */
    public const STATUSES = [
        self::STATUS_PENDING,
        self::STATUS_CONFIRMED,
        self::STATUS_REJECTED,
        self::STATUS_CANCELLED,
        self::STATUS_COMPLETED,
    ];

    public const EVENT_WEDDING = 'wedding';

    public const EVENT_ENGAGEMENT = 'engagement';

    public const EVENT_BIRTHDAY_PARTY = 'birthday_party';

    public const EVENT_SEMINAR = 'seminar';

    public const EVENT_CORPORATE_EVENT = 'corporate_event';

    public const EVENT_GATHERING = 'gathering';

    public const EVENT_GRADUATION = 'graduation';

    public const EVENT_EXHIBITION = 'exhibition';

    public const EVENT_WORKSHOP = 'workshop';

    public const EVENT_OTHER = 'other';

    /**
     * @var array<int, string>
     */
    public const EVENT_CATEGORIES = [
        self::EVENT_WEDDING,
        self::EVENT_ENGAGEMENT,
        self::EVENT_BIRTHDAY_PARTY,
        self::EVENT_SEMINAR,
        self::EVENT_CORPORATE_EVENT,
        self::EVENT_GATHERING,
        self::EVENT_GRADUATION,
        self::EVENT_EXHIBITION,
        self::EVENT_WORKSHOP,
        self::EVENT_OTHER,
    ];

    /**
     * Server-managed fields such as booking_code, status, snapshot audit
     * timestamps, and cancellation actors are intentionally not fillable.
     * They are assigned through forceFill() by the booking service.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'event_date' => 'date',
            'guest_count' => 'integer',
            'venue_price' => 'decimal:2',
            'addons_total' => 'decimal:2',
            'total_price' => 'decimal:2',
            'cancellation_requested_at' => 'datetime',
            'cancellation_reviewed_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }

    public function isPending(): bool
    {
        return $this->status === self::STATUS_PENDING;
    }

    public function isConfirmed(): bool
    {
        return $this->status === self::STATUS_CONFIRMED;
    }

    public function isRejected(): bool
    {
        return $this->status === self::STATUS_REJECTED;
    }

    public function isCancelled(): bool
    {
        return $this->status === self::STATUS_CANCELLED;
    }

    public function isCompleted(): bool
    {
        return $this->status === self::STATUS_COMPLETED;
    }

    public function hasPendingCancellationRequest(): bool
    {
        if ($this->cancellation_requested_at === null) {
            return false;
        }

        return $this->cancellation_reviewed_at === null
            || $this->cancellation_requested_at->gt($this->cancellation_reviewed_at);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function venue(): BelongsTo
    {
        return $this->belongsTo(Venue::class);
    }

    public function addons(): BelongsToMany
    {
        return $this->belongsToMany(Addon::class, 'booking_addons')
            ->using(BookingAddon::class)
            ->withPivot(['addon_name', 'addon_price']);
    }

    public function bookingAddons(): HasMany
    {
        return $this->hasMany(BookingAddon::class);
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }

    public function notifications(): HasMany
    {
        return $this->hasMany(Notification::class);
    }
}
