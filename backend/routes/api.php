<?php

use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\MahasiswaController;
use App\Http\Controllers\Api\MataKuliahController;
use App\Http\Controllers\Api\NilaiController;
use Illuminate\Support\Facades\Route;




Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => config('app.name'),
        'phase' => 'foundation',
    ]);
});

Route::apiResource('mahasiswas', MahasiswaController::class);
Route::apiResource('mata-kuliahs', MataKuliahController::class);
Route::apiResource('nilais', NilaiController::class);
Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
