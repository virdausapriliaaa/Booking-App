<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class BlockedDateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'blocked_date' => ['required', 'date'],
            'start_time' => ['nullable', 'date_format:H:i,H:i:s'],
            'end_time' => ['nullable', 'date_format:H:i,H:i:s'],
            'reason' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $start = $this->input('start_time');
            $end = $this->input('end_time');

            if (($start === null) !== ($end === null)) {
                $validator->errors()->add(
                    'start_time',
                    'Jam mulai dan jam selesai blocked date harus diisi keduanya atau dikosongkan keduanya.'
                );

                return;
            }

            if ($start !== null && $end !== null && strtotime((string) $end) <= strtotime((string) $start)) {
                $validator->errors()->add(
                    'end_time',
                    'Jam selesai harus setelah jam mulai.'
                );
            }
        });
    }
}
