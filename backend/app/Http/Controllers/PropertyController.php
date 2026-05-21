<?php

namespace App\Http\Controllers;

use App\Models\Property;
use App\Models\PropertyImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PropertyController extends Controller
{
    /**
     * Display a listing of properties with filtering and pagination.
     */
    public function index(Request $request)
    {
        $query = Property::with(['images', 'category', 'reviews'])->where('is_active', true);

        // Filter by category
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by search / destination
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('city', 'like', "%{$search}%")
                  ->orWhere('country', 'like', "%{$search}%")
                  ->orWhere('address', 'like', "%{$search}%")
                  ->orWhere('title', 'like', "%{$search}%");
            });
        }

        // Filter by capacity / guests
        if ($request->filled('guests')) {
            $query->where('max_guests', '>=', $request->guests);
        }

        // Filter by bedrooms
        if ($request->filled('bedrooms')) {
            $query->where('bedrooms', '>=', $request->bedrooms);
        }

        // Filter by bathrooms
        if ($request->filled('bathrooms')) {
            $query->where('bathrooms', '>=', $request->bathrooms);
        }

        // Filter by price range
        if ($request->filled('min_price')) {
            $query->where('price_per_night', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price_per_night', '<=', $request->max_price);
        }

        // Filter by date availability (check-in and check-out)
        // A property is available if it has no confirmed booking that overlaps with the requested dates.
        if ($request->filled('check_in') && $request->filled('check_out')) {
            $checkIn = $request->check_in;
            $checkOut = $request->check_out;

            $query->whereDoesHave('bookings', function($q) use ($checkIn, $checkOut) {
                $q->where('status', 'confirmed')
                  ->where(function($bQuery) use ($checkIn, $checkOut) {
                      $bQuery->whereBetween('check_in', [$checkIn, $checkOut])
                             ->orWhereBetween('check_out', [$checkIn, $checkOut])
                             ->orWhere(function($inner) use ($checkIn, $checkOut) {
                                 $inner->where('check_in', '<=', $checkIn)
                                       ->where('check_out', '>=', $checkOut);
                             });
                  });
            });
        }

        // Paginate properties
        $properties = $query->latest()->paginate(20);

        // Add average rating & review count to properties dynamically
        $properties->getCollection()->transform(function($property) {
            $ratings = $property->reviews->pluck('rating');
            $property->average_rating = $ratings->count() > 0 ? round($ratings->average(), 2) : null;
            $property->reviews_count = $ratings->count();
            unset($property->reviews); // Keep response size smaller
            return $property;
        });

        return response()->json([
            'status' => 'success',
            'data' => $properties
        ]);
    }

    /**
     * Display a single property with details, host, amenities, and reviews.
     */
    public function show($id)
    {
        $property = Property::with([
            'host', 
            'category', 
            'images', 
            'amenities', 
            'reviews.user'
        ])->find($id);

        if (!$property) {
            return response()->json([
                'status' => 'error',
                'message' => 'Property not found'
            ], 404);
        }

        // Add average rating & review count
        $ratings = $property->reviews->pluck('rating');
        $property->average_rating = $ratings->count() > 0 ? round($ratings->average(), 2) : null;
        $property->reviews_count = $ratings->count();

        return response()->json([
            'status' => 'success',
            'data' => $property
        ]);
    }

    /**
     * Store a newly created property (Host feature).
     */
    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'country' => 'required|string|max:100',
            'price_per_night' => 'required|numeric|min:0',
            'bedrooms' => 'required|integer|min:0',
            'bathrooms' => 'required|integer|min:0',
            'max_guests' => 'required|integer|min:1',
            'amenities' => 'nullable|array',
            'amenities.*' => 'exists:amenities,id',
            'images' => 'required|array|min:1',
            'images.*' => 'image|mimes:jpeg,png,jpg,gif|max:4096'
        ]);

        $property = Property::create([
            'user_id' => $request->user()->id,
            'category_id' => $request->category_id,
            'title' => $request->title,
            'description' => $request->description,
            'address' => $request->address,
            'city' => $request->city,
            'country' => $request->country,
            'price_per_night' => $request->price_per_night,
            'bedrooms' => $request->bedrooms,
            'bathrooms' => $request->bathrooms,
            'max_guests' => $request->max_guests,
            'is_active' => true
        ]);

        // Sync amenities if provided
        if ($request->has('amenities')) {
            $property->amenities()->sync($request->amenities);
        }

        // Store and link uploaded images
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $imageFile) {
                $path = $imageFile->store('properties', 'public');
                PropertyImage::create([
                    'property_id' => $property->id,
                    'image_path' => Storage::url($path),
                    'is_primary' => $index === 0
                ]);
            }
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Property listed successfully',
            'data' => $property->load(['images', 'amenities'])
        ], 201);
    }

    /**
     * Update the specified property.
     */
    public function update(Request $request, $id)
    {
        $property = Property::find($id);

        if (!$property) {
            return response()->json(['status' => 'error', 'message' => 'Property not found'], 404);
        }

        // Only host or admin can edit
        if ($property->user_id !== $request->user()->id && $request->user()->role !== 'admin') {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'country' => 'required|string|max:100',
            'price_per_night' => 'required|numeric|min:0',
            'bedrooms' => 'required|integer|min:0',
            'bathrooms' => 'required|integer|min:0',
            'max_guests' => 'required|integer|min:1',
            'amenities' => 'nullable|array',
            'amenities.*' => 'exists:amenities,id',
        ]);

        $property->update($request->only(
            'category_id', 'title', 'description', 'address', 'city', 'country',
            'price_per_night', 'bedrooms', 'bathrooms', 'max_guests'
        ));

        if ($request->has('amenities')) {
            $property->amenities()->sync($request->amenities);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Property updated successfully',
            'data' => $property->load(['images', 'amenities'])
        ]);
    }

    /**
     * Delete a property and its local images.
     */
    public function destroy(Request $request, $id)
    {
        $property = Property::with('images')->find($id);

        if (!$property) {
            return response()->json(['status' => 'error', 'message' => 'Property not found'], 404);
        }

        if ($property->user_id !== $request->user()->id && $request->user()->role !== 'admin') {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 403);
        }

        // Delete property files from public disk
        foreach ($property->images as $img) {
            if (!str_starts_with($img->image_path, 'http')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $img->image_path));
            }
        }

        $property->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Property deleted successfully'
        ]);
    }
}
