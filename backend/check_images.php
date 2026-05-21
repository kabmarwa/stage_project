<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$images = \App\Models\PropertyImage::all();
foreach ($images as $img) {
    echo $img->property_id . ' : ' . $img->image_path . "\n";
}
