<?php

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Property;
use App\Models\PropertyImage;

$propertiesWithoutImages = Property::doesntHave('images')->get();

$defaultImages = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80'
];

$count = 0;
foreach ($propertiesWithoutImages as $property) {
    $randomImage = $defaultImages[array_rand($defaultImages)];
    PropertyImage::create([
        'property_id' => $property->id,
        'image_path' => $randomImage,
        'is_primary' => true
    ]);
    $count++;
}

echo "Added default images to $count properties.\n";
