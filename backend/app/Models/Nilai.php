<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Nilai extends Model
{
    use HasFactory;

    protected $fillable = [
        'mahasiswa_id',
        'mata_kuliah_id',
        'nilai_angka',
        'nilai_huruf',
    ];

    public static function calculateNilaiHuruf(int $nilaiAngka): string
    {
        if ($nilaiAngka >= 85) {
            return 'A';
        }

        if ($nilaiAngka >= 70) {
            return 'B';
        }

        if ($nilaiAngka >= 55) {
            return 'C';
        }

        if ($nilaiAngka >= 40) {
            return 'D';
        }

        return 'E';
    }

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class);
    }

    public function mataKuliah()
    {
        return $this->belongsTo(MataKuliah::class);
    }
}
