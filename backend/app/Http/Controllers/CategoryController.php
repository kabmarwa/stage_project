<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Amenity;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Get all categories and amenities.
     */
    public function index()
    {
        $categories = Category::all();
        $amenities = Amenity::all();

        return response()->json([
            'status' => 'success',
            'categories' => $categories,
            'amenities' => $amenities
        ]);
    }
}
