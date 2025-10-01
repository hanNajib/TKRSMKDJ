<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoriesController extends Controller
{
    public function index()
    {
        $categories = Category::all();
        return $this->messageData("Categories retrieved", $categories);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
            'description' => 'nullable|string',
        ]);

        $category = Category::create($request->only('name', 'description'));
        return $this->messageData("Category created", $category, 201);
    }

    public function update(Request $request, $id)
    {
        $category = Category::find($id);
        if (!$category) {
            return $this->errorMessage("Category not found", "No category found with ID $id", 404);
        }

        $request->validate([
            'name' => 'sometimes|string|max:255|unique:categories,name,' . $id,
            'description' => 'nullable|string',
        ]);

        $category->update($request->only('name', 'description'));
        return $this->messageData("Category updated", $category);
    }

    public function destroy($id)
    {
        $category = Category::find($id);
        if (!$category) {
            return $this->errorMessage("Category not found", "No category found with ID $id", 404);
        }

        $category->delete();
        return $this->messageData("Category deleted");
    }
}
