<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Models\Property;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    /**
     * Get user's favorited properties.
     */
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $favorites = Favorite::with(['property.images', 'property.category', 'property.reviews'])
            ->where('user_id', $userId)
            ->get()
            ->pluck('property');

        // Filter out null/deleted properties
        $favorites = $favorites->filter();

        // Calculate average ratings for favorited properties
        $favorites->transform(function($property) {
            $ratings = $property->reviews->pluck('rating');
            $property->average_rating = $ratings->count() > 0 ? round($ratings->average(), 2) : null;
            $property->reviews_count = $ratings->count();
            unset($property->reviews);
            return $property;
        });

        return response()->json([
            'status' => 'success',
            'data' => $favorites->values()
        ]);
    }

    /**
     * Toggle favorite status for a property.
     */
    public function toggle(Request $request, $propertyId)
    {
        $userId = $request->user()->id;

        $property = Property::find($propertyId);
        if (!$property) {
            return response()->json([
                'status' => 'error',
                'message' => 'Property not found'
            ], 404);
        }

        $favorite = Favorite::where('user_id', $userId)
            ->where('property_id', $propertyId)
            ->first();

        if ($favorite) {
            $favorite->delete();
            $isFavorite = false;
            $message = 'Removed from favorites';
        } else {
            Favorite::create([
                'user_id' => $userId,
                'property_id' => $propertyId
            ]);
            $isFavorite = true;
            $message = 'Added to favorites';
        }

        return response()->json([
            'status' => 'success',
            'message' => $message,
            'is_favorite' => $isFavorite
        ]);
    }
}
