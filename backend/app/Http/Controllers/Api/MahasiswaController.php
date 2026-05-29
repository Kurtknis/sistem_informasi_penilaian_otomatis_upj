<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Api\StoreMahasiswaRequest;
use App\Http\Requests\Api\UpdateMahasiswaRequest;
use App\Http\Controllers\Controller;
use App\Models\Mahasiswa;
use Illuminate\Http\Request;

class MahasiswaController extends Controller
{
    public function index(Request $request)
    {
        $perPage = max(1, min((int) $request->query('per_page', 10), 50));
        $search = $request->query('search');

        $mahasiswas = Mahasiswa::query()
            ->when($search, function ($query, $search) {
                $query->where('nama', 'like', "%{$search}%")
                    ->orWhere('nim', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Mahasiswa fetched successfully',
            'data' => $mahasiswas->items(),
            'meta' => [
                'current_page' => $mahasiswas->currentPage(),
                'last_page' => $mahasiswas->lastPage(),
                'per_page' => $mahasiswas->perPage(),
                'total' => $mahasiswas->total(),
            ],
        ]);
    }

    public function store(StoreMahasiswaRequest $request)
    {
        $mahasiswa = Mahasiswa::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Mahasiswa created successfully',
            'data' => $mahasiswa,
        ], 201);
    }

    public function show($id)
    {
        $mahasiswa = Mahasiswa::find($id);

        if (! $mahasiswa) {
            return $this->notFoundResponse();
        }

        return response()->json([
            'success' => true,
            'message' => 'Mahasiswa fetched successfully',
            'data' => $mahasiswa,
        ]);
    }

    public function update(UpdateMahasiswaRequest $request, $id)
    {
        $mahasiswa = Mahasiswa::find($id);

        if (! $mahasiswa) {
            return $this->notFoundResponse();
        }

        $mahasiswa->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Mahasiswa updated successfully',
            'data' => $mahasiswa->fresh(),
        ]);
    }

    public function destroy($id)
    {
        $mahasiswa = Mahasiswa::find($id);

        if (! $mahasiswa) {
            return $this->notFoundResponse();
        }

        $mahasiswa->delete();

        return response()->json([
            'success' => true,
            'message' => 'Mahasiswa deleted successfully',
            'data' => null,
        ]);
    }

    private function notFoundResponse()
    {
        return response()->json([
            'success' => false,
            'message' => 'Mahasiswa not found',
            'errors' => [],
        ], 404);
    }
}
