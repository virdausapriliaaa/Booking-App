<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'user_id',
    'booking_id',
    'type',
    'title',
    'message',
    'is_read',
    'read_at',
])]
class Notification extends Model
{
    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'notifications';

    public const TYPE_BOOKING_STATUS_CHANGED = 'booking_status_changed';

    public const TYPE_PAYMENT_RECORDED = 'payment_recorded';

    public const TYPE_CANCELLATION_REQUESTED = 'cancellation_requested';

    public const TYPE_CANCELLATION_REVIEWED = 'cancellation_reviewed';

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_read' => 'boolean',
            'read_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }
}
