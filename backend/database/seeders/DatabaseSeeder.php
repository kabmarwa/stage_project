<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\Amenity;
use App\Models\Property;
use App\Models\PropertyImage;
use App\Models\Booking;
use App\Models\Review;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Users
        $admin = User::create([
            'name' => 'Airbnb Admin',
            'email' => 'admin@airbnb.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'phone' => '+1 (555) 019-2834',
            'avatar' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        ]);

        $host = User::create([
            'name' => 'Sarah Connor',
            'email' => 'host@airbnb.com',
            'password' => Hash::make('password'),
            'role' => 'user',
            'phone' => '+1 (555) 012-3456',
            'avatar' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        ]);

        $guest = User::create([
            'name' => 'John Doe',
            'email' => 'guest@airbnb.com',
            'password' => Hash::make('password'),
            'role' => 'user',
            'phone' => '+1 (555) 098-7654',
            'avatar' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        ]);

        // 2. Create Categories
        $categoriesData = [
            ['name' => 'Beachfront', 'icon' => 'Umbrella', 'description' => 'Properties right on the water'],
            ['name' => 'Cabins', 'icon' => 'Home', 'description' => 'Cozy wooden cabins in the mountains or forests'],
            ['name' => 'Iconic cities', 'icon' => 'Compass', 'description' => 'Beautiful metropolitan lofts and apartments'],
            ['name' => 'Mansions', 'icon' => 'Crown', 'description' => 'Luxurious estates and grand properties'],
            ['name' => 'Countryside', 'icon' => 'Tree', 'description' => 'Serene country cottages and farm stays'],
            ['name' => 'Treehouses', 'icon' => 'Wind', 'description' => 'Elevated living in lush canopies'],
        ];

        $categories = [];
        foreach ($categoriesData as $cat) {
            $categories[$cat['name']] = Category::create($cat);
        }

        // 3. Create Amenities
        $amenitiesData = [
            ['name' => 'Wi-Fi', 'icon' => 'Wifi'],
            ['name' => 'Kitchen', 'icon' => 'Utensils'],
            ['name' => 'Free parking', 'icon' => 'Car'],
            ['name' => 'Pool', 'icon' => 'Droplet'],
            ['name' => 'Air conditioning', 'icon' => 'Wind'],
            ['name' => 'TV', 'icon' => 'Tv'],
            ['name' => 'Dedicated workspace', 'icon' => 'Briefcase'],
            ['name' => 'Pets allowed', 'icon' => 'Smile'],
        ];

        $amenities = [];
        foreach ($amenitiesData as $am) {
            $amenities[] = Amenity::create($am);
        }

        // 4. Create Properties & PropertyImages
        $propertiesData = require __DIR__ . '/MoroccanPropertiesData.php';

        foreach ($propertiesData as $propInfo) {
            $catId = $categories[$propInfo['category']]->id;

            $property = Property::create([
                'user_id' => $host->id,
                'category_id' => $catId,
                'title' => $propInfo['title'],
                'description' => $propInfo['description'],
                'address' => $propInfo['address'],
                'city' => $propInfo['city'],
                'country' => $propInfo['country'],
                'lat' => $propInfo['lat'],
                'lng' => $propInfo['lng'],
                'price_per_night' => $propInfo['price_per_night'],
                'bedrooms' => $propInfo['bedrooms'],
                'bathrooms' => $propInfo['bathrooms'],
                'max_guests' => $propInfo['max_guests'],
                'is_active' => true
            ]);

            // Add Images
            foreach ($propInfo['images'] as $index => $imageUrl) {
                PropertyImage::create([
                    'property_id' => $property->id,
                    'image_path' => $imageUrl,
                    'is_primary' => $index === 0
                ]);
            }

            // Sync random amenities (4 to 6 amenities per property)
            $randomAmenityIds = collect($amenities)->random(rand(4, 6))->pluck('id')->toArray();
            $property->amenities()->sync($randomAmenityIds);

            // Create Mock Bookings & Reviews for this property
            // Mock confirmed booking by guest
            $booking = Booking::create([
                'user_id' => $guest->id,
                'property_id' => $property->id,
                'check_in' => now()->subDays(10)->format('Y-m-d'),
                'check_out' => now()->subDays(6)->format('Y-m-d'),
                'guests' => 2,
                'total_price' => $property->price_per_night * 4,
                'status' => 'confirmed'
            ]);

            Review::create([
                'user_id' => $guest->id,
                'property_id' => $property->id,
                'booking_id' => $booking->id,
                'rating' => 5,
                'comment' => "Absolutely stunning stay! The property was exactly as described, incredibly clean, and the host was extremely helpful and welcoming. Highly recommended!"
            ]);

            // Add a second review from another random user
            $anotherUser = User::create([
                'name' => 'Alice Watson',
                'email' => 'alice' . uniqid() . '@example.com',
                'password' => Hash::make('password'),
                'role' => 'user',
                'avatar' => 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
            ]);

            Review::create([
                'user_id' => $anotherUser->id,
                'property_id' => $property->id,
                'rating' => 4,
                'comment' => "Very beautiful place and peaceful. We really enjoyed the views and the modern touches. Check-in was smooth, will come back again."
            ]);
        }
    }
}
