<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Property;
use Illuminate\Http\Request;
use Carbon\Carbon;

class BookingController extends Controller
{
    /**
     * Display a list of the authenticated user's bookings.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        // Load bookings where the user is the guest
        $bookings = Booking::with(['property.images', 'property.host'])
            ->where('user_id', $user->id)
            ->latest()
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $bookings
        ]);
    }

    /**
     * Store a newly created booking in the database.
     */
    public function store(Request $request)
    {
        $request->validate([
            'property_id' => 'required|exists:properties,id',
            'check_in' => 'required|date|after_or_equal:today',
            'check_out' => 'required|date|after:check_in',
            'guests' => 'required|integer|min:1',
        ]);

        $property = Property::find($request->property_id);
        $checkIn = Carbon::parse($request->check_in);
        $checkOut = Carbon::parse($request->check_out);

        // 1. Verify property guest capacity
        if ($request->guests > $property->max_guests) {
            return response()->json([
                'status' => 'error',
                'message' => "Maximum allowed guests for this property is {$property->max_guests}."
            ], 422);
        }

        // 2. Check for overlapping bookings
        $overlapExists = Booking::where('property_id', $property->id)
            ->where('status', 'confirmed')
            ->where(function($q) use ($request) {
                $q->whereBetween('check_in', [$request->check_in, $request->check_out])
                  ->orWhereBetween('check_out', [$request->check_in, $request->check_out])
                  ->or(function($sub) use ($request) {
                      $sub->where('check_in', '<=', $request->check_in)
                          ->where('check_out', '>=', $request->check_out);
                  });
            })
            ->exists();

        if ($overlapExists) {
            return response()->json([
                'status' => 'error',
                'message' => 'This property is already booked for the selected dates.'
            ], 422);
        }

        // 3. Calculate total price
        $nights = $checkIn->diffInDays($checkOut);
        if ($nights <= 0) $nights = 1;
        $totalPrice = $property->price_per_night * $nights;

        // 4. Create booking
        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'property_id' => $property->id,
            'check_in' => $request->check_in,
            'check_out' => $request->check_out,
            'guests' => $request->guests,
            'total_price' => $totalPrice,
            'status' => 'confirmed' // Pre-approved in this simple clone
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Booking created successfully!',
            'data' => $booking->load('property')
        ], 201);
    }

    /**
     * Cancel a booking.
     */
    public function cancel(Request $request, $id)
    {
        $booking = Booking::with('property')->find($id);

        if (!$booking) {
            return response()->json([
                'status' => 'error',
                'message' => 'Booking not found'
            ], 404);
        }

        // Only guest, host of property or admin can cancel
        $isGuest = $booking->user_id === $request->user()->id;
        $isHost = $booking->property->user_id === $request->user()->id;
        $isAdmin = $request->user()->role === 'admin';

        if (!$isGuest && !$isHost && !$isAdmin) {
            return response()->json([
                'status' => 'error',
                'message' => 'Unauthorized to cancel this booking'
            ], 403);
        }

        if ($booking->status === 'cancelled') {
            return response()->json([
                'status' => 'error',
                'message' => 'Booking is already cancelled'
            ], 422);
        }

        $booking->update(['status' => 'cancelled']);

        return response()->json([
            'status' => 'success',
            'message' => 'Booking cancelled successfully',
            'data' => $booking
        ]);
    }
}
