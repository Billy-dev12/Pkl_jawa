<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kerja extends Model
{
    protected $fillable = [
        'nama_perusahaan',
        'alamat_perusahaan',
    ];

    public function listNames()
    {
        return $this->hasMany(List_name::class);
    }
}
