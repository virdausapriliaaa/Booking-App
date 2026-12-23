<?php

namespace App\Http\Requests;

use App\Models\Booking;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class CancelBookingRequest extends FormRequest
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
            'reason' => ['nullable', 'string', 'max:1000'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $booking = $this->route('booking');

            if ($booking instanceof Booking
                && $booking->isConfirmed()
                && blank($this->input('reason'))) {
                $validator->errors()->add(
                    'reason',
                    'Alasan pembatalan wajib diisi untuk booking yang sudah dikonfirmasi.'
                );
            }
        });
    }
}
