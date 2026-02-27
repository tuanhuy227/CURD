<?php

namespace App\Models;


use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Task extends Model
{
     use HasFactory;

    protected $fillable = [
        'title',
        'content',
        'priority',
        'due_date',
        'project_id',
    ];

    protected $casts = [
        'due_date' => 'date:Y-m-d',
    ];

    // n Task - 1 Project
    public function project(){
        return $this->belongsTo(Project::class);
    }

    public function attachments()
    {
        return $this->hasMany(Attachment::class);
    }
}
