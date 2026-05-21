<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Booking;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    /**
     * Store a new review for a property.
     */
    public function store(Request $request)
    {
        $request->validate([
            'property_id' => 'required|exists:properties,id',
            'booking_id' => 'nullable|exists:bookings,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|min:10',
        ]);

        // Optional: Check if guest actually stayed at the property
        $userId = $request->user()->id;

        // If booking_id is provided, verify it belongs to the user and is for the target property
        if ($request->filled('booking_id')) {
            $booking = Booking::where('id', $request->booking_id)
                ->where('user_id', $userId)
                ->where('property_id', $request->property_id)
                ->first();

            if (!$booking) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Invalid booking details provided for this review.'
                ], 422);
            }
        }

        // Prevent duplicate reviews on the same booking
        if ($request->filled('booking_id')) {
            $exists = Review::where('booking_id', $request->booking_id)->exists();
            if ($exists) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'You have already reviewed this booking!'
                ], 422);
            }
        }

        $review = Review::create([
            'user_id' => $userId,
            'property_id' => $request->property_id,
            'booking_id' => $request->booking_id,
            'rating' => $request->rating,
            'comment' => $request->comment
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Thank you for your review!',
            'data' => $review->load('user')
        ], 201);
    }
}
