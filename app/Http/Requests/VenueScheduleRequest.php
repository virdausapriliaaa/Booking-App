<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class VenueScheduleRequest extends FormRequest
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
            'day_of_week' => ['required', 'integer', 'between:0,6'],
            'is_closed' => ['sometimes', 'boolean'],
            'open_time' => ['nullable', 'required_unless:is_closed,true', 'date_format:H:i,H:i:s'],
            'close_time' => ['nullable', 'required_unless:is_closed,true', 'date_format:H:i,H:i:s'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            if ($this->boolean('is_closed')) {
                return;
            }

            $open = $this->input('open_time');
            $close = $this->input('close_time');

            if ($open !== null && $close !== null && strtotime((string) $close) <= strtotime((string) $open)) {
                $validator->errors()->add(
                    'close_time',
                    'Jam selesai harus setelah jam buka.'
                );
            }
        });
    }
}
