<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    protected $fillable = [
        'user_id',
        'category_id',
        'title',
        'description',
        'address',
        'city',
        'country',
        'lat',
        'lng',
        'price_per_night',
        'bedrooms',
        'bathrooms',
        'max_guests',
        'area',
        'has_kitchen',
        'has_living_room',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'price_per_night' => 'decimal:2',
        'lat' => 'decimal:8',
        'lng' => 'decimal:8',
        'area' => 'decimal:2',
        'has_kitchen' => 'boolean',
        'has_living_room' => 'boolean',
    ];

    public function host()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function images()
    {
        return $this->hasMany(PropertyImage::class);
    }

    public function amenities()
    {
        return $this->belongsToMany(Amenity::class, 'property_amenities');
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function favorites()
    {
        return $this->hasMany(Favorite::class);
    }
}
