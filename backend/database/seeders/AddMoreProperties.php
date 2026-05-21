<?php

namespace Database\Seeders;

use App\Models\Property;
use App\Models\PropertyImage;
use App\Models\Amenity;
use Illuminate\Database\Seeder;

class AddMoreProperties extends Seeder
{
    public function run(): void
    {
        $hostId = 2;
        $amenityIds = Amenity::pluck('id')->toArray();

        $images = [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
            'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
        ];

        $props = [
            // Marrakech
            // format: [title, city, category_id, description, address, lat, lng, price, bedrooms, bathrooms, max_guests, area, has_kitchen, has_living_room]
            ['Villa Majorelle', 'Marrakech', 3, 'Superbe villa avec jardin privé près du Jardin Majorelle.', 'Guéliz', 31.6340, -8.0100, 280, 4, 3, 8, 250.00, true, true],
            ['Appartement Koutoubia', 'Marrakech', 3, 'Appartement moderne avec vue sur la Koutoubia.', 'Médina', 31.6258, -7.9891, 120, 2, 1, 4, 80.00, true, true],
            ['Riad des Épices', 'Marrakech', 3, 'Riad traditionnel rénové au cœur de la médina.', 'Derb Dabachi', 31.6295, -7.9811, 95, 3, 2, 6, 150.00, true, true],
            ['Maison Palmeraie', 'Marrakech', 5, 'Maison de campagne dans la Palmeraie avec piscine.', 'Palmeraie', 31.6700, -8.0200, 350, 5, 4, 10, 400.00, true, true],
            ['Studio Hivernage', 'Marrakech', 3, 'Studio cosy dans le quartier chic de l\'Hivernage.', 'Hivernage', 31.6180, -8.0150, 75, 1, 1, 2, 45.00, true, false],
            // Casablanca
            ['Villa Anfa', 'Casablanca', 4, 'Villa luxueuse dans le quartier résidentiel d\'Anfa.', 'Anfa', 33.5731, -7.6200, 500, 5, 4, 10, 500.00, true, true],
            ['Appartement Marina', 'Casablanca', 3, 'Appartement avec vue mer à la Marina de Casablanca.', 'Marina', 33.6000, -7.6300, 150, 2, 2, 4, 100.00, true, true],
            ['Loft Art Déco', 'Casablanca', 3, 'Loft spacieux dans un immeuble Art Déco du centre-ville.', 'Centre Ville', 33.5920, -7.6186, 110, 2, 1, 3, 90.00, true, true],
            ['Maison Californie', 'Casablanca', 4, 'Grande maison familiale dans le quartier Californie.', 'Californie', 33.5500, -7.6700, 220, 4, 3, 8, 280.00, true, true],
            ['Penthouse Corniche', 'Casablanca', 4, 'Penthouse de standing sur la Corniche avec terrasse panoramique.', 'Corniche', 33.5950, -7.6400, 400, 3, 2, 6, 200.00, true, true],
            // Agadir
            ['Villa Taghazout', 'Agadir', 1, 'Villa en bord de mer avec accès direct à la plage.', 'Taghazout', 30.5400, -9.7100, 300, 4, 3, 8, 220.00, true, true],
            ['Appartement Marina Agadir', 'Agadir', 1, 'Appartement lumineux face à la marina.', 'Marina', 30.4200, -9.6000, 90, 2, 1, 4, 75.00, true, true],
            ['Maison Surf', 'Agadir', 1, 'Maison idéale pour les surfeurs avec vue océan.', 'Tamraght', 30.5100, -9.7000, 130, 3, 2, 6, 120.00, true, true],
            // Tanger
            ['Villa Cap Spartel', 'Tanger', 1, 'Villa de prestige au Cap Spartel avec vue sur le détroit.', 'Cap Spartel', 35.7900, -5.9200, 450, 5, 4, 10, 450.00, true, true],
            ['Appartement Kasbah', 'Tanger', 3, 'Appartement charmant dans la Kasbah historique.', 'Kasbah', 35.7872, -5.8133, 80, 2, 1, 4, 60.00, true, true],
            ['Maison Médina Tanger', 'Tanger', 3, 'Maison traditionnelle rénovée dans la vieille médina.', 'Médina', 35.7850, -5.8100, 100, 3, 2, 5, 110.00, true, true],
            // Essaouira
            ['Riad Mogador', 'Essaouira', 3, 'Riad authentique à deux pas des remparts.', 'Médina', 31.5085, -9.7700, 110, 3, 2, 6, 140.00, true, true],
            ['Villa Diabat', 'Essaouira', 5, 'Villa paisible dans le village de Diabat avec jardin.', 'Diabat', 31.4800, -9.7900, 180, 4, 3, 8, 190.00, true, true],
            ['Appartement Port', 'Essaouira', 3, 'Appartement avec vue sur le port de pêche.', 'Port', 31.5120, -9.7750, 70, 1, 1, 2, 50.00, true, false],
            // Rabat
            ['Villa Souissi', 'Rabat', 4, 'Villa de luxe dans le quartier ambassadeur de Souissi.', 'Souissi', 33.9716, -6.8498, 380, 5, 4, 10, 400.00, true, true],
            ['Appartement Agdal', 'Rabat', 3, 'Appartement moderne dans le quartier d\'Agdal.', 'Agdal', 33.9800, -6.8600, 95, 2, 1, 4, 85.00, true, true],
            ['Maison Hassan', 'Rabat', 3, 'Maison familiale près de la Tour Hassan.', 'Hassan', 34.0209, -6.8234, 120, 3, 2, 6, 130.00, true, true],
            // Fès
            ['Riad Bab Boujloud', 'Fès', 3, 'Riad de charme près de la porte Bab Boujloud.', 'Médina', 34.0622, -4.9826, 85, 3, 2, 6, 120.00, true, true],
            ['Villa Fès Jadid', 'Fès', 3, 'Villa moderne dans la ville nouvelle de Fès.', 'Ville Nouvelle', 34.0400, -5.0000, 200, 4, 3, 8, 250.00, true, true],
            ['Appartement Borj Fez', 'Fès', 3, 'Appartement haut standing au centre commercial Borj Fez.', 'Borj Fez', 34.0300, -5.0100, 110, 2, 2, 4, 95.00, true, true],
            // Chefchaouen
            ['Maison Bleue', 'Chefchaouen', 3, 'Maison traditionnelle bleue avec terrasse panoramique.', 'Médina', 35.1688, -5.2636, 75, 2, 1, 4, 70.00, true, true],
            ['Villa Ras El Ma', 'Chefchaouen', 5, 'Villa au bord de la rivière Ras El Ma.', 'Ras El Ma', 35.1750, -5.2500, 160, 3, 2, 6, 180.00, true, true],
            // Ouarzazate
            ['Kasbah Atlas', 'Ouarzazate', 5, 'Kasbah restaurée avec vue sur les montagnes de l\'Atlas.', 'Route de Zagora', 30.9200, -6.9000, 140, 4, 3, 8, 200.00, true, true],
            ['Maison Rose du Désert', 'Ouarzazate', 5, 'Maison en pisé dans un village berbère authentique.', 'Skoura', 31.0600, -6.5500, 90, 2, 1, 4, 80.00, true, true],
            // Dakhla
            ['Villa Lagon', 'Dakhla', 1, 'Villa face au lagon de Dakhla, paradis du kitesurf.', 'Lagon', 23.7200, -15.9400, 250, 3, 2, 6, 200.00, true, true],
            ['Appartement Dakhla Centre', 'Dakhla', 3, 'Appartement au centre de Dakhla avec vue mer.', 'Centre', 23.6848, -15.9580, 80, 2, 1, 3, 70.00, true, true],
            // Ifrane
            ['Chalet Cèdre', 'Ifrane', 2, 'Chalet en bois au cœur de la forêt de cèdres.', 'Forêt de Cèdres', 33.5500, -5.1200, 190, 3, 2, 6, 150.00, true, true],
            ['Villa Michlifen', 'Ifrane', 2, 'Villa de montagne près de la station de ski Michlifen.', 'Michlifen', 33.4100, -5.0800, 280, 4, 3, 8, 300.00, true, true],
            // Meknès
            ['Riad Moulay Ismail', 'Meknès', 3, 'Riad historique près du mausolée Moulay Ismail.', 'Médina', 33.8935, -5.5547, 70, 2, 1, 4, 65.00, true, true],
            ['Villa Hamria', 'Meknès', 3, 'Villa spacieuse dans le quartier résidentiel d\'Hamria.', 'Hamria', 33.8800, -5.5600, 150, 4, 3, 8, 200.00, true, true],
            // Tétouan
            ['Appartement Martil', 'Tétouan', 1, 'Appartement en front de mer à Martil.', 'Martil', 35.6200, -5.2700, 65, 2, 1, 4, 60.00, true, true],
            ['Maison Médina Tétouan', 'Tétouan', 3, 'Maison andalouse dans la médina blanche.', 'Médina', 35.5710, -5.3680, 85, 3, 2, 5, 100.00, true, true],
            // Al Hoceima
            ['Villa Quemado', 'Al Hoceima', 1, 'Villa sur la colline dominant la baie de Quemado.', 'Quemado', 35.2500, -3.9300, 200, 3, 2, 6, 180.00, true, true],
            // Safi
            ['Maison Potier', 'Safi', 3, 'Maison avec atelier de poterie sur le toit.', 'Colline des Potiers', 32.2990, -9.2370, 60, 2, 1, 3, 55.00, true, true],
            // El Jadida
            ['Appartement Haouzia', 'El Jadida', 1, 'Appartement moderne à la plage de Haouzia.', 'Haouzia', 33.2800, -8.5200, 80, 2, 1, 4, 70.00, true, true],
            // Kenitra
            ['Villa Mehdia', 'Kenitra', 1, 'Villa avec accès direct à la plage de Mehdia.', 'Mehdia', 34.2600, -6.6700, 170, 3, 2, 6, 160.00, true, true],
            // Asilah
            ['Maison Asilah Art', 'Asilah', 3, 'Maison d\'artiste dans les ruelles peintes d\'Asilah.', 'Médina', 35.4650, -6.0340, 90, 2, 1, 4, 75.00, true, true],
            ['Villa Plage Asilah', 'Asilah', 1, 'Villa les pieds dans le sable à Asilah.', 'Plage', 35.4700, -6.0400, 220, 4, 3, 8, 200.00, true, true],
            // Nador
            ['Appartement Mar Chica', 'Nador', 1, 'Appartement avec vue sur la lagune Mar Chica.', 'Corniche', 35.1700, -2.9300, 75, 2, 1, 4, 70.00, true, true],
            // Oujda
            ['Villa Angad', 'Oujda', 3, 'Villa calme avec grand jardin à Oujda.', 'Angad', 34.6814, -1.9086, 130, 4, 3, 8, 150.00, true, true],
            ['Appartement Centre Oujda', 'Oujda', 3, 'Appartement au cœur du centre-ville d\'Oujda.', 'Centre', 34.6867, -1.9114, 55, 2, 1, 3, 50.00, true, true],
            // Merzouga
            ['Camp Luxe Sahara', 'Merzouga', 5, 'Camp de luxe au milieu des dunes de l\'Erg Chebbi.', 'Erg Chebbi', 31.0970, -4.0130, 300, 1, 1, 2, 40.00, false, true],
            // Zagora
            ['Kasbah Palmier', 'Zagora', 5, 'Kasbah traditionnelle sous les palmiers dattiers.', 'Palmeraie', 30.3300, -5.8400, 100, 3, 2, 6, 120.00, true, true],
            // More Marrakech
            ['Villa Jardin Secret', 'Marrakech', 4, 'Villa avec jardin secret et fontaine en zellige.', 'Médina', 31.6310, -7.9900, 320, 5, 4, 10, 300.00, true, true],
            ['Appartement Gueliz Chic', 'Marrakech', 3, 'Appartement design au cœur de Gueliz.', 'Gueliz', 31.6350, -8.0050, 100, 2, 1, 4, 90.00, true, true],
            // More Casablanca
            ['Villa Dar Bouazza', 'Casablanca', 1, 'Villa balnéaire à Dar Bouazza avec piscine.', 'Dar Bouazza', 33.5100, -7.8000, 280, 4, 3, 8, 250.00, true, true],
            ['Appartement Twin Center', 'Casablanca', 3, 'Appartement luxueux au pied des Twin Center.', 'Maarif', 33.5850, -7.6300, 160, 3, 2, 5, 120.00, true, true],
            // More Agadir
            ['Villa Founty', 'Agadir', 1, 'Villa en front de mer dans le quartier de Founty.', 'Founty', 30.4100, -9.6200, 240, 4, 3, 8, 200.00, true, true],
            ['Maison Souss', 'Agadir', 5, 'Maison de campagne dans la vallée du Souss.', 'Souss', 30.3500, -9.5000, 110, 3, 2, 6, 130.00, true, true],
            // More Tanger
            ['Villa Malabata', 'Tanger', 4, 'Villa de luxe sur la route de Malabata avec vue mer.', 'Malabata', 35.8000, -5.7800, 380, 5, 4, 10, 350.00, true, true],
            ['Appartement Tanger City', 'Tanger', 3, 'Appartement moderne dans Tanger City Center.', 'Tanger City Center', 35.7700, -5.8200, 95, 2, 1, 4, 80.00, true, true],
            // More Rabat
            ['Appartement Hay Riad', 'Rabat', 3, 'Appartement familial dans le quartier Hay Riad.', 'Hay Riad', 33.9600, -6.8700, 85, 3, 2, 6, 110.00, true, true],
            ['Villa Temara Plage', 'Rabat', 1, 'Villa en bord de plage à Temara.', 'Temara', 33.9200, -6.9100, 200, 4, 3, 8, 180.00, true, true],
            // More Fès
            ['Maison Jardin Jnan', 'Fès', 5, 'Maison avec jardin dans le quartier Jnan Sbil.', 'Jnan Sbil', 34.0500, -4.9900, 130, 3, 2, 6, 140.00, true, true],
            // More Essaouira
            ['Villa Sidi Kaouki', 'Essaouira', 1, 'Villa bohème en bord de plage à Sidi Kaouki.', 'Sidi Kaouki', 31.3800, -9.7900, 200, 3, 2, 6, 160.00, true, true],
            // More Chefchaouen
            ['Appartement Cascade Akchour', 'Chefchaouen', 5, 'Appartement nature près de la cascade d\'Akchour.', 'Akchour', 35.2300, -5.1700, 65, 2, 1, 4, 50.00, true, true],
            // More Ouarzazate
            ['Villa Ait Benhaddou', 'Ouarzazate', 5, 'Villa face au Ksar Ait Benhaddou, patrimoine UNESCO.', 'Ait Benhaddou', 31.0470, -7.1300, 170, 3, 2, 6, 150.00, true, true],
            // More Dakhla
            ['Villa Kite Dakhla', 'Dakhla', 1, 'Villa sportive pour amateurs de kitesurf.', 'Pointe de l\'Or', 23.7500, -15.8700, 190, 3, 2, 6, 150.00, true, true],
            // More Ifrane
            ['Maison Azrou', 'Ifrane', 2, 'Maison en pierre dans la ville d\'Azrou, cœur du Moyen Atlas.', 'Azrou', 33.4400, -5.2200, 100, 3, 2, 5, 110.00, true, true],
            // Taroudant
            ['Riad Taroudant', 'Taroudant', 3, 'Riad dans la petite Marrakech, entouré de remparts.', 'Médina', 30.4700, -8.8800, 80, 3, 2, 6, 100.00, true, true],
            ['Villa Arganeraie', 'Taroudant', 5, 'Villa au milieu des arganiers avec vue sur l\'Anti-Atlas.', 'Arganeraie', 30.5000, -8.9000, 160, 4, 3, 8, 200.00, true, true],
            // Beni Mellal
            ['Villa Ain Asserdoun', 'Beni Mellal', 5, 'Villa près de la source d\'Ain Asserdoun.', 'Ain Asserdoun', 32.3400, -6.3600, 120, 3, 2, 6, 130.00, true, true],
            // Errachidia
            ['Maison Ziz', 'Errachidia', 5, 'Maison dans la vallée du Ziz avec vue sur les palmeraies.', 'Vallée du Ziz', 31.9300, -4.4300, 85, 3, 2, 5, 90.00, true, true],
            // Mohammedia
            ['Villa Mohammedia Plage', 'Mohammedia', 1, 'Villa en bord de mer à Mohammedia avec jardin.', 'Plage', 33.6900, -7.3800, 190, 4, 3, 8, 170.00, true, true],
            // Taza
            ['Maison Cascades Taza', 'Taza', 5, 'Maison rustique près des cascades de Ras El Oued.', 'Ras El Oued', 34.2100, -4.0100, 70, 2, 1, 4, 60.00, true, true],
            // M'diq
            ['Appartement M\'diq Marina', 'M\'diq', 1, 'Appartement face à la marina de M\'diq.', 'Marina', 35.6850, -5.3200, 95, 2, 1, 4, 80.00, true, true],
            ['Villa Cabo Negro', 'M\'diq', 1, 'Villa de luxe à Cabo Negro avec piscine privée.', 'Cabo Negro', 35.6500, -5.2800, 350, 5, 4, 10, 300.00, true, true],
            // Tiznit
            ['Maison Tiznit', 'Tiznit', 3, 'Maison dans la cité de l\'argent avec patio.', 'Médina', 29.6977, -9.7996, 55, 2, 1, 3, 50.00, true, true],
            // Saidia
            ['Appartement Saidia Med', 'Saidia', 1, 'Appartement dans la station balnéaire Mediterrania Saidia.', 'Mediterrania', 35.0900, -2.3400, 85, 2, 1, 4, 75.00, true, true],
            ['Villa Saidia Plage', 'Saidia', 1, 'Villa pieds dans l\'eau sur la plage dorée de Saidia.', 'Plage', 35.0950, -2.3200, 230, 4, 3, 8, 200.00, true, true],
        ];

        $count = 0;
        foreach ($props as $p) {
            $property = Property::create([
                'user_id'        => $hostId,
                'category_id'    => $p[2],
                'title'          => $p[0],
                'description'    => $p[3],
                'address'        => $p[4],
                'city'           => $p[1],
                'country'        => 'Morocco',
                'lat'            => $p[5],
                'lng'            => $p[6],
                'price_per_night'=> $p[7],
                'bedrooms'       => $p[8],
                'bathrooms'      => $p[9],
                'max_guests'     => $p[10],
                'area'           => $p[11],
                'has_kitchen'    => $p[12],
                'has_living_room'=> $p[13],
                'is_active'      => true,
            ]);

            // Add 3 images per property
            for ($i = 0; $i < 3; $i++) {
                PropertyImage::create([
                    'property_id' => $property->id,
                    'image_path'  => $images[array_rand($images)],
                    'is_primary'  => $i === 0,
                ]);
            }

            // Random amenities
            shuffle($amenityIds);
            $property->amenities()->sync(array_slice($amenityIds, 0, rand(3, 6)));
            $count++;
        }

        echo "Added $count properties. Total: " . Property::count() . "\n";
    }
}
