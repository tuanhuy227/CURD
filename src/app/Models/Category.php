<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Facades\Storage;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'type',
        'icon',
    ];

    protected $appends = [
        'icon_url'
    ];

    public function getIconUrlAttribute()
    {
        return Storage::disk('public')->url($this->icon);
    }

    // n-n Project
    public function projects()
    {
        return $this->belongsToMany(Project::class, 'project_category');
    }
}
