<?php

namespace App\Http\Requests;

use App\Models\Payment;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class RecordPaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    /**
     * The amount is intentionally not accepted from the client: on-site
     * payments are recorded for the booking total calculated on the server.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'status' => [
                'required',
                Rule::in([
                    Payment::STATUS_PAID,
                    Payment::STATUS_CANCELLED,
                    Payment::STATUS_REFUNDED,
                ]),
            ],
            'method' => [
                'nullable',
                'required_if:status,'.Payment::STATUS_PAID,
                Rule::in(Payment::METHODS),
            ],
            'paid_at' => [
                'nullable',
                'required_if:status,'.Payment::STATUS_PAID,
                'date',
            ],
            'notes' => ['nullable', 'string'],
        ];
    }
}
