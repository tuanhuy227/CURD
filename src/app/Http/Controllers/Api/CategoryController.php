<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Category::query();
        if ($request->filled('search')){
            $query->where('name', 'like', '%'.$request->search.'%')
            ->orWhere('description', 'like', '%'.$request->search.'%');
        }

        return response()->json($query->paginate(10));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
        'name' => 'required|string|unique:categories',
        'description' => 'nullable|string',
        'type' => 'required|in:internal,external',
        'icon' => 'nullable|file'
    ]);

    if ($request->hasFile('icon')) {
        $data['icon'] =
            $request->file('icon')->store('categories', 'public');
    }

    $category = Category::create($data);

    return response()->json($category, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return response()->json(Category::findOrFail($id));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $category = Category::findOrFail($id);

        $data = $request->validate([
            'name'=> 'string|unique:categories,name,'.$category->id,
            'description' => 'nullable|string',
            'type' => 'in:internal,external',
            'icon' => 'nullable|file'
        ]);

        if ($request->hasFile('icon')) {
            $data['icon']  = $request->file('icon')->store('categories', 'public');
        };

        $category->update($data);

        return response()->json($category);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = Category::findOrFail($id);
        $category->delete();

        return response()->json(null, 200);
    }
}
