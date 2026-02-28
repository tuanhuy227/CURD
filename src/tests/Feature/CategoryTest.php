<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use App\Models\Category;
use App\Models\Project;


class CategoryTest extends TestCase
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
     * A basic feature test example.
     */
    public function test_can_list_categories(): void
    {
        $response = $this->getJson('/api/categories');

        $response->assertStatus(200);
    }

    public function test_can_create_category():void
    {
        Storage::fake('public');

        $file = UploadedFile::fake()->create('icon.png', 100);

        $data = [
            'name' => 'New Category',
            'description' => 'Category Description',
            'type' => 'internal',
            'icon' =>  null,
        ];

        $response = $this->postJson('/api/categories', $data);

        $response->assertStatus(201);
        $this->assertDatabaseHas('categories', $data);
    }

     public function test_can_update_category():void
    {
        Storage::fake('public');

        $file = UploadedFile::fake()->create('icon.png', 100);

        $category = Category::factory()->create();

        $data = [
            'name' => 'New Category',
            'description' => 'Category Description',
            'type' => 'internal',
            'icon' =>  null,
        ];

        $response = $this->putJson('/api/categories/' . $category->id, $data);

        $response->assertStatus(200);
        $this->assertDatabaseHas('categories', $data);
    }

    public function test_can_delete_category():void
    {
        $category = Category::factory()->create();

        $response = $this->deleteJson("/api/categories/{$category->id}");

        $response->assertStatus(200);
        $this->assertDatabaseMissing('categories', ['id' => $category->id]);
    }

    public function test_can_show_category():void
    {
        $category = Category::factory()->create();

        $response = $this->getJson("/api/categories/{$category->id}");

        $response->assertStatus(200);
    }
}
