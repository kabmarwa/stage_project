<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            $table->decimal('area', 8, 2)->nullable()->after('max_guests');
            $table->boolean('has_kitchen')->default(false)->after('area');
            $table->boolean('has_living_room')->default(false)->after('has_kitchen');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            $table->dropColumn(['area', 'has_kitchen', 'has_living_room']);
        });
    }
};
