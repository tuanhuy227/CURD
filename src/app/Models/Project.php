<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Project extends Model
{
     use HasFactory;
        protected $fillable = [
        'name',
        'description',
        'status',
        'document_file',
        'start_date',
        'end_date',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date'   => 'date',
    ];

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }

    public function categories() 
    {
        return $this->belongsToMany(Category::class, 'project_category');
    }
}
