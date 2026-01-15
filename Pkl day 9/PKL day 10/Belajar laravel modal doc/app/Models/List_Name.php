<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class List_Name extends Model
{
    protected $table = 'list_names';

    protected $fillable = [
        'nama',
        'no_hp',
        'kerja_id',
    ];
    public function kerja()
    {
        return $this->belongsTo(Kerja::class);
    }
}
