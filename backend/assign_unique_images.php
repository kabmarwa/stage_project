<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Property;
use App\Models\PropertyImage;

// Delete all current property images to start fresh
PropertyImage::truncate();

$availableImages = [
    '/real-1.jpg', '/real-2.jpg', '/real-3.jpg', '/real-4.jpg', '/real-5.jpg', 
    '/real-6.jpg', '/real-7.jpg', '/real-8.jpg', '/real-9.jpg',
    '/new-hero-1.jpg', '/new-hero-2.jpg', '/new-hero-3.jpg', '/new-hero-4.jpg', '/new-hero-5.jpg',
    '/coastal-1.png', '/coastal-2.png', '/coastal-3.png', '/coastal-4.png', '/coastal-5.png',
    '/hero-1.jpg', '/hero-2.png', '/hero-3.png', '/hero-4.png', '/hero-5.png'
];

// Shuffle once to randomize the pool
shuffle($availableImages);

$properties = Property::all();
$imageIndex = 0;

foreach ($properties as $property) {
    // Pick 3 images by sliding through the array
    $selectedImages = [];
    for ($i = 0; $i < 3; $i++) {
        $selectedImages[] = $availableImages[$imageIndex % count($availableImages)];
        $imageIndex++;
    }
    
    // To ensure maximum variety, we scramble the 3 selected images for this specific property
    shuffle($selectedImages);
    
    foreach ($selectedImages as $index => $imgPath) {
        PropertyImage::create([
            'property_id' => $property->id,
            'image_path' => $imgPath,
            'is_primary' => $index === 0
        ]);
    }
}

echo "Successfully assigned unique combinations of " . count($availableImages) . " realistic local photos to all " . $properties->count() . " properties.\n";
