<?php

namespace App\Http\Requests;

use App\Models\Booking;
use App\Models\Venue;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'venue_id' => ['required', 'integer', 'exists:venues,id'],
            'event_category' => ['required', Rule::in(Booking::EVENT_CATEGORIES)],
            'event_date' => ['required', 'date', 'after_or_equal:today'],
            'start_time' => ['required', 'date_format:H:i,H:i:s'],
            'end_time' => ['required', 'date_format:H:i,H:i:s', 'after:start_time'],
            'guest_count' => ['required', 'integer', 'min:1'],
            'addon_ids' => ['nullable', 'array'],
            'addon_ids.*' => ['integer', 'distinct', 'exists:addons,id'],
            'notes' => ['nullable', 'string'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $guestCount = $this->input('guest_count');

            if (! is_numeric($guestCount)) {
                return;
            }

            $venue = Venue::find($this->input('venue_id'));

            if ($venue !== null && (int) $guestCount > $venue->capacity) {
                $validator->errors()->add(
                    'guest_count',
                    'Jumlah tamu tidak boleh melebihi kapasitas venue.'
                );
            }
        });
    }
}
