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
        Schema::create('venues', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained()->restrictOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('address');
            $table->string('location')->index();
            $table->decimal('price', 12, 2)->unsigned();
            $table->unsignedInteger('capacity');
            $table->decimal('area', 10, 2)->unsigned()->nullable();
            $table->enum('status', ['draft', 'active', 'inactive'])->default('draft')->index();
            $table->softDeletes();
            $table->timestamps();

            $table->index(['status', 'category_id']);
            $table->index(['status', 'location']);
        });

        if (DB::connection()->getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE venues ADD CONSTRAINT venues_capacity_positive CHECK (capacity >= 1)');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('venues');
    }
};
