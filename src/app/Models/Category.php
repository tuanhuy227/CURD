<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'type',
        'icon',
    ];

    // n-n Project
    public function projects()
    {
        return $this->belongsToMany(Project::class, 'project_category');
    }
}
