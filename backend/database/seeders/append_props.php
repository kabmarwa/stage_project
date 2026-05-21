<?php

$data = include('c:/Users/HP/Desktop/AirBnb/backend/database/seeders/MoroccanPropertiesData.php');

$newProperties = [
    // Tetouan
    [
        'category' => 'Iconic cities',
        'title' => 'Tetouan White Pigeon Apartment',
        'description' => 'A cozy apartment in the heart of the Andalusian-style medina of Tetouan. Enjoy the vibrant local culture and short drive to the Mediterranean beaches.',
        'address' => 'Medina of Tetouan',
        'city' => 'Tetouan',
        'country' => 'Morocco',
        'lat' => 35.5785,
        'lng' => -5.3684,
        'price_per_night' => 60.00,
        'bedrooms' => 2,
        'bathrooms' => 1,
        'max_guests' => 4,
        'images' => ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80']
    ],
    // Ifrane
    [
        'category' => 'Cabins',
        'title' => 'Swiss-Style Chalet in Ifrane',
        'description' => 'A beautiful European-style chalet nestled in the snowy mountains of Ifrane. Perfect for winter skiing or summer hiking.',
        'address' => 'Avenue de la Marche Verte',
        'city' => 'Ifrane',
        'country' => 'Morocco',
        'lat' => 33.5266,
        'lng' => -5.1065,
        'price_per_night' => 150.00,
        'bedrooms' => 4,
        'bathrooms' => 2,
        'max_guests' => 8,
        'images' => ['https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=1200&q=80']
    ],
    // Merzouga
    [
        'category' => 'Countryside',
        'title' => 'Luxury Sahara Desert Camp',
        'description' => 'Experience the magic of the Sahara in this ultra-luxurious desert camp. Features private bathrooms, plush beds, and traditional music by the campfire.',
        'address' => 'Erg Chebbi Dunes',
        'city' => 'Merzouga',
        'country' => 'Morocco',
        'lat' => 31.0968,
        'lng' => -4.0125,
        'price_per_night' => 220.00,
        'bedrooms' => 1,
        'bathrooms' => 1,
        'max_guests' => 2,
        'images' => ['https://images.unsplash.com/photo-1528150233400-3023e35abec2?auto=format&fit=crop&w=1200&q=80']
    ],
    // Al Hoceima
    [
        'category' => 'Beachfront',
        'title' => 'Al Hoceima Cliffside Villa',
        'description' => 'Overlooking the crystal-clear Mediterranean sea, this modern villa offers a private infinity pool and direct access to Quemado Beach.',
        'address' => 'Corniche Al Hoceima',
        'city' => 'Al Hoceima',
        'country' => 'Morocco',
        'lat' => 35.2517,
        'lng' => -3.9372,
        'price_per_night' => 300.00,
        'bedrooms' => 3,
        'bathrooms' => 3,
        'max_guests' => 6,
        'images' => ['https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80']
    ],
    // Safi
    [
        'category' => 'Iconic cities',
        'title' => 'Traditional Pottery Artist House',
        'description' => 'Stay in the pottery capital of Morocco. This charming historic house is filled with local ceramics and features a roof terrace overlooking the old Portuguese fort.',
        'address' => 'Colline des Potiers',
        'city' => 'Safi',
        'country' => 'Morocco',
        'lat' => 32.2994,
        'lng' => -9.2372,
        'price_per_night' => 55.00,
        'bedrooms' => 2,
        'bathrooms' => 1,
        'max_guests' => 3,
        'images' => ['https://images.unsplash.com/photo-1502672019681-eca4cd8d8706?auto=format&fit=crop&w=1200&q=80']
    ],
    // El Jadida
    [
        'category' => 'Iconic cities',
        'title' => 'Portuguese City Riad',
        'description' => 'A meticulously restored riad within the ancient walls of the Portuguese City. Short walk to the famous underground cistern.',
        'address' => 'Cite Portugaise',
        'city' => 'El Jadida',
        'country' => 'Morocco',
        'lat' => 33.2549,
        'lng' => -8.5060,
        'price_per_night' => 85.00,
        'bedrooms' => 3,
        'bathrooms' => 2,
        'max_guests' => 5,
        'images' => ['https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80']
    ],
    // Kenitra
    [
        'category' => 'Iconic cities',
        'title' => 'Mehdia Beach Apartment',
        'description' => 'Modern apartment just a few minutes drive from Mehdia Beach. Ideal for surfers and families looking for a relaxing stay.',
        'address' => 'Quartier Maamora',
        'city' => 'Kenitra',
        'country' => 'Morocco',
        'lat' => 34.2589,
        'lng' => -6.5888,
        'price_per_night' => 65.00,
        'bedrooms' => 2,
        'bathrooms' => 1,
        'max_guests' => 4,
        'images' => ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80']
    ],
    // Zagora
    [
        'category' => 'Countryside',
        'title' => 'Zagora Palm Grove Kasbah',
        'description' => 'A traditional earth kasbah situated under the shade of thousands of date palms. Authentic Berber hospitality and cuisine included.',
        'address' => 'Palmeraie de Zagora',
        'city' => 'Zagora',
        'country' => 'Morocco',
        'lat' => 30.3324,
        'lng' => -5.8388,
        'price_per_night' => 95.00,
        'bedrooms' => 3,
        'bathrooms' => 3,
        'max_guests' => 6,
        'images' => ['https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=1200&q=80']
    ],
    // Nador
    [
        'category' => 'Iconic cities',
        'title' => 'Mar Chica Lagoon View Flat',
        'description' => 'A high-end apartment offering stunning views over the Mar Chica lagoon. Modern amenities and close to the best seafood restaurants.',
        'address' => 'Corniche Nador',
        'city' => 'Nador',
        'country' => 'Morocco',
        'lat' => 35.1688,
        'lng' => -2.9335,
        'price_per_night' => 110.00,
        'bedrooms' => 2,
        'bathrooms' => 2,
        'max_guests' => 4,
        'images' => ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80']
    ],
    // Casablanca (Another one)
    [
        'category' => 'Mansions',
        'title' => 'Bouskoura Golf Villa',
        'description' => 'An expansive, modern luxury villa overlooking the green golf course in Bouskoura, just outside Casablanca. Features a huge pool and gym.',
        'address' => 'Bouskoura Golf City',
        'city' => 'Casablanca',
        'country' => 'Morocco',
        'lat' => 33.4542,
        'lng' => -7.6444,
        'price_per_night' => 450.00,
        'bedrooms' => 5,
        'bathrooms' => 5,
        'max_guests' => 10,
        'images' => ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80']
    ]
];
/* Ensure at least 80 properties (20 per page x 4 pages) */
$requiredTotal = 80;
$currentCount = count($data) + count($newProperties);
if ($currentCount < $requiredTotal) {
    $additionalNeeded = $requiredTotal - $currentCount;
    $cities = ['Marrakech', 'Casablanca', 'Agadir', 'Rabat', 'Fes', 'Tangier', 'Essaouira', 'Ouarzazate', 'Chefchaouen', 'Meknes'];
    $categories = ['Villa', 'Apartment', 'House', 'Cottage', 'Mansion'];
    for ($i = 0; $i < $additionalNeeded; $i++) {
        $city = $cities[array_rand($cities)];
        $category = $categories[array_rand($categories)];
        $title = "$category in $city " . ($i + 1);
        $newProperties[] = [
            'category' => $category,
            'title' => $title,
            'description' => "A beautiful $category located in $city, offering modern amenities and comfortable stay.",
            'address' => "$city Center",
            'city' => $city,
            'country' => 'Morocco',
            'lat' => rand(-3500000, 3500000) / 100000,
            'lng' => rand(-10000000, -1000000) / 100000,
            'price_per_night' => rand(50, 500),
            'bedrooms' => rand(1, 5),
            'bathrooms' => rand(1, 3),
            'max_guests' => rand(2, 10),
            'images' => ['https://source.unsplash.com/collection/190727/800x600']
        ];
    }
}
$data = array_merge($data, $newProperties);

$content = "<?php\n\nreturn " . var_export($data, true) . ";\n";
file_put_contents('c:/Users/HP/Desktop/AirBnb/backend/database/seeders/MoroccanPropertiesData.php', $content);
echo "Properties added successfully.\n";
