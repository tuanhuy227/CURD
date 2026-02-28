<?php

namespace App\Imports;

use App\Models\Project;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class ProjectsImport implements ToModel, WithHeadingRow
{
    /**
    * @param array $row
    *
    * @return \Illuminate\Database\Eloquent\Model|null
    */
    public function model(array $row)
    {
        return new Project([
            'name'        => trim($row['name']),
            'description' => trim($row['description']),
            'status'      => trim($row['status']),
            'start_date'  => trim($row['start_date']),
            'end_date'    => trim($row['end_date']),
    ]);
    }
}
