<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Property;
use App\Models\Booking;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    /**
     * Helper to verify if the user is an admin.
     */
    private function checkAdmin(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            abort(response()->json(['status' => 'error', 'message' => 'Unauthorized. Admin role required.'], 403));
        }
    }

    /**
     * Get admin dashboard stats.
     */
    public function stats(Request $request)
    {
        $this->checkAdmin($request);

        $totalUsers = User::count();
        $totalProperties = Property::count();
        $totalBookings = Booking::count();
        $totalRevenue = Booking::where('status', 'confirmed')->sum('total_price');

        return response()->json([
            'status' => 'success',
            'stats' => [
                'total_users' => $totalUsers,
                'total_properties' => $totalProperties,
                'total_bookings' => $totalBookings,
                'total_revenue' => round($totalRevenue, 2)
            ]
        ]);
    }

    /**
     * List all users.
     */
    public function users(Request $request)
    {
        $this->checkAdmin($request);

        $users = User::latest()->paginate(10);
        return response()->json([
            'status' => 'success',
            'data' => $users
        ]);
    }

    /**
     * List all properties.
     */
    public function properties(Request $request)
    {
        $this->checkAdmin($request);

        $properties = Property::with(['host', 'category'])->latest()->paginate(10);
        return response()->json([
            'status' => 'success',
            'data' => $properties
        ]);
    }

    /**
     * List all bookings.
     */
    public function bookings(Request $request)
    {
        $this->checkAdmin($request);

        $bookings = Booking::with(['user', 'property.host'])->latest()->paginate(10);
        return response()->json([
            'status' => 'success',
            'data' => $bookings
        ]);
    }

    /**
     * Toggle property active status.
     */
    public function togglePropertyStatus(Request $request, $id)
    {
        $this->checkAdmin($request);

        $property = Property::find($id);
        if (!$property) {
            return response()->json(['status' => 'error', 'message' => 'Property not found'], 404);
        }

        $property->is_active = !$property->is_active;
        $property->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Property status updated successfully',
            'is_active' => $property->is_active
        ]);
    }

    /**
     * Delete user account.
     */
    public function destroyUser(Request $request, $id)
    {
        $this->checkAdmin($request);

        $user = User::find($id);
        if (!$user) {
            return response()->json(['status' => 'error', 'message' => 'User not found'], 404);
        }

        if ($user->id === $request->user()->id) {
            return response()->json(['status' => 'error', 'message' => 'Cannot delete your own admin account.'], 422);
        }

        $user->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'User account deleted successfully'
        ]);
    }
}
