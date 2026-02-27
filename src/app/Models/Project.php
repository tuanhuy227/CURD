<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Facades\Storage;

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
        'start_date' => 'date:Y-m-d',
        'end_date'   => 'date:Y-m-d',
    ];

    protected $appends = [
        'document_url',
    ];

    public function getDocumentUrlAttribute()
    {
        if (!$this->document_file) return null;
        return Storage::disk('public')->url($this->document_file);
    }

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }

    public function categories()
    {
        return $this->belongsToMany(Category::class, 'project_category');
    }
}
