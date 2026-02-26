<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Project;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(
            Project::with('categories')->paginate(10)
        );
    }

    /**
     * Store a newly created resource in storage.
     */
   public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'status' => 'required|in:planning,in_progress,completed',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'document_file' => 'nullable|file',
            'category_ids' => 'array'
        ]);

        if ($request->hasFile('document_file')) {
            $data['document_file'] =
                $request->file('document_file')->store('projects');
        }

        $project = Project::create($data);

        if (!empty($data['category_ids'])) {
            $project->categories()->sync($data['category_ids']);
        }

        return response()->json($project, 201);
    }

    /**
     * Display the specified resource.
     */
      public function show(Project $project)
    {
        return response()->json(
            $project->load('categories')
        );
    }

    /**
     * Update the specified resource in storage.
     */
     public function update(Request $request, Project $project)
    {
        $data = $request->validate([
            'name' => 'string',
            'description' => 'string',
            'status' => 'in:planning,in_progress,completed',
            'document_file' => 'file',
            'category_ids' => 'array'
        ]);

        if ($request->hasFile('document_file')) {
            $data['document_file'] =
                $request->file('document_file')->store('projects');
        }

        $project->update($data);

        if (isset($data['category_ids'])) {
            $project->categories()->sync($data['category_ids']);
        }

        return response()->json($project);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Project $project)
    {
        $project->delete();
        return response()->json(null, 204);
    }
}
