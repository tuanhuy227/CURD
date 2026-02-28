<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Maatwebsite\Excel\Facades\Excel;
use App\Models\Project;
use App\Models\User;
use App\Models\Category;

class ProjectTest extends TestCase
{
     use RefreshDatabase;
       protected function setUp(): void
    {
        parent::setUp();

        // Tạo và đăng nhập user mặc định cho toàn bộ test
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');
    }
    /**
     * Test importing projects from an Excel file.
     */
    public function test_can_import_projects_from_excel(): void
    {
         Storage::fake('local');

        $file = UploadedFile::fake()->createWithContent(
        'projects.csv',
        "name,description,status,start_date,end_date
        Project 1,Desc 1,in_progress,2025-01-01,2025-12-31
        Project 2,Desc 2,completed,2025-02-01,2025-11-30"
        );

        $response = $this->postJson('/api/projects/import', [
            'file' => $file,
        ]);

        $response->assertStatus(200);
        $this->assertDatabaseHas('projects', ['name' => 'Project 1']);
        $this->assertDatabaseHas('projects', ['name' => 'Project 2']); 
    }

    public function test_can_list_projects():void
    {
        $response = $this->getJson('api/projects');

        $response->assertStatus(200);
    }

    public function test_can_show_project():void
    {
        $project = Project::factory()->create();
        $response = $this->getJson("api/projects/{$project->id}");
         $response->assertStatus(200);
    }

    public function test_can_create_project():void
    {
        $category = Category::factory()->create();
        $data = [
            'name' => 'string',
            'description' => 'string',
            'status' => 'planning',
            'document_file' => 'projects/' . fake()->uuid() . '.pdf',
            'category_ids' => [$category->id]
        ];

        $response = $this->postJson('/api/projects', $data);

        $response->assertStatus(201);
    }

    public function test_can_update_project():void
    {
        $category = Category::factory()->create();
        $project = Project::factory()->create();

        $data = [
            'name' => 'string',
            'description' => 'string',
            'status' => 'planning',
            'document_file' => 'projects/' . fake()->uuid() . '.pdf',
            'category_ids' => [$category->id]
        ];

        $response = $this->putJson("/api/projects/{$project->id}", $data);

        $response->assertStatus(200);
    }

     public function test_can_delete_proj():void
    {
         $project = Project::factory()->create();

        $response = $this->deleteJson("/api/projects/{$project->id}");

        $response->assertStatus(200);
        $this->assertDatabaseMissing('projects', ['id' => $project->id]);
    }

    


}