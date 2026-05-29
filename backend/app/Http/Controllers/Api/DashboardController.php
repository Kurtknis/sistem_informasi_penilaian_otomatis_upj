<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Mahasiswa;
use App\Models\MataKuliah;
use App\Models\Nilai;

class DashboardController extends Controller
{
    public function stats()
    {
        return response()->json([
            'success' => true,
            'message' => 'Dashboard statistics fetched successfully',
            'data' => [
                'total_mahasiswa' => Mahasiswa::count(),
                'total_mata_kuliah' => MataKuliah::count(),
                'total_nilai' => Nilai::count(),
            ],
        ]);
    }
}
