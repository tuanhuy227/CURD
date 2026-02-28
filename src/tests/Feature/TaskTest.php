<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Task;
use App\Models\Project;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class TaskTest extends TestCase
{
    use RefreshDatabase;
    /**
     * A basic feature test example.
     */
    protected function setUp(): void
    {
        parent::setUp();

        // Tạo và đăng nhập user mặc định cho toàn bộ test
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');
    }

    public function test_can_list_tasks():void
    {
        $response = $this->getJson('/api/tasks');
        $response->assertStatus(200);
    }

    public function test_can_show_task(): void
    {
        $task = Task::factory()->create();
        $response = $this->getJson("/api/tasks/{$task->id}");
        $response->assertStatus(200);
    }

    public function test_can_create_task():void
    {
         Storage::fake('public');
        $file = UploadedFile::fake()->create('test.pdf', 100);

        $project = Project::factory()->create();
        $data = [
            'title' => 'New Category',
            'content' => 'Category Description',
            'priority' => 'low',
            'due_date' =>  '2027-12-12',
            'project_id' => $project->id,
        ];

        $response = $this->postJson('/api/tasks', $data + [
             'attachments' => [$file],
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('tasks', $data);
        $this->assertDatabaseHas('attachments', [
            'file_name' => 'test.pdf',
        ]);
    }

     public function test_can_edit_task():void
    {

        Storage::fake('public');
        $file = UploadedFile::fake()->create('test.pdf', 100);
         $project = Project::factory()->create();
         $task = Task::factory()->create();
        $data = [
            'title' => 'New Category',
            'content' => 'Category Description',
            'priority' => 'low',
            'due_date' =>  '2027-12-12',
            'project_id' => $project->id
        ];

        $response = $this->putJson("/api/tasks/{$task->id}", $data + [ 'attachments'  => [$file]]);

        $response->assertStatus(200);
        $this->assertDatabaseHas('tasks', $data);
        $this->assertDatabaseHas('attachments', [
            'file_name' => 'test.pdf',
        ]);
    }

      public function test_can_delete_task():void
    {
         $tasks = Task::factory()->create();

        $response = $this->deleteJson("/api/tasks/{$tasks->id}");

        $response->assertStatus(200);
        $this->assertDatabaseMissing('tasks', ['id' => $tasks->id]);
    }
}
