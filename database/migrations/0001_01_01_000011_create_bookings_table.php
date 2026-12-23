<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_code')->unique();
            $table->foreignId('user_id')->constrained()->restrictOnDelete();
            $table->foreignId('venue_id')->constrained()->restrictOnDelete();
            $table->string('venue_name');
            $table->enum('event_category', [
                'wedding',
                'engagement',
                'birthday_party',
                'seminar',
                'corporate_event',
                'gathering',
                'graduation',
                'exhibition',
                'workshop',
                'other',
            ]);
            $table->date('event_date');
            $table->time('start_time');
            $table->time('end_time');
            $table->unsignedInteger('guest_count');
            $table->text('notes')->nullable();
            $table->decimal('venue_price', 12, 2)->unsigned();
            $table->decimal('addons_total', 12, 2)->unsigned()->default(0);
            $table->decimal('total_price', 12, 2)->unsigned();
            $table->enum('status', [
                'pending',
                'confirmed',
                'rejected',
                'cancelled',
                'completed',
            ])->default('pending');
            $table->timestamp('cancellation_requested_at')->nullable();
            $table->foreignId('cancellation_requested_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('cancellation_reason')->nullable();
            $table->foreignId('cancellation_reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('cancellation_reviewed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->foreignId('cancelled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['venue_id', 'event_date', 'start_time', 'end_time', 'status'], 'bookings_overlap_idx');
            $table->index(['user_id', 'status']);
            $table->index(['status', 'created_at']);
        });

        if (DB::connection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE bookings ADD CONSTRAINT bookings_time_range CHECK (end_time > start_time)');
            DB::statement('ALTER TABLE bookings ADD CONSTRAINT bookings_guest_count_positive CHECK (guest_count >= 1)');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
