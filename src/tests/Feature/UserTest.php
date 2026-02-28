<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;

class UserTest extends TestCase
{
        
        use RefreshDatabase;
    /**
     * A basic feature test example.
     */
    public function test_can_register(): void
    {
        $data = [
            'name' => 'Test User',
            'email' => 'tuanhuy@gmail.com',
            'password' => 'password'
        ];

        $response = $this->post('/api/register', $data);

        $response->assertStatus(200);
    }

     public function test_can_login(): void
    {
        $data = [
            'name' => 'Test User',
            'email' => 'tuanhuy@gmail.com',
            'password' => 'password'
        ];

        $this->post('/api/register', $data);

        $response = $this->post('/api/login', [
            'email' => 'tuanhuy@gmail.com',
            'password' => 'password'
        ]);

        $response->assertStatus(200);
    }

     public function test_can_not_login(): void
    {
        $data = [
            'name' => 'Test User',
            'email' => 'tuanhuy@gmail.com',
            'password' => 'password'
        ];

        $this->post('/api/register', $data);

        $response = $this->post('/api/login', [
            'email' => 'tuanhuy1@gmail.com',
            'password' => 'password'
        ]);

        $response->assertStatus(401);
    }

    public function test_can_get_info(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');

        $response = $this->get('/api/me');

        $response->assertStatus(200);
    }

    public function test_can_logout():void 
    {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');
        
        $response = $this->post('/api/logout');

        $response->assertStatus(200);
    }
}