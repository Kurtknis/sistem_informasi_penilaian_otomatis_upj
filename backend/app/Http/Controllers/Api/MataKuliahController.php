<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Api\StoreMataKuliahRequest;
use App\Http\Requests\Api\UpdateMataKuliahRequest;
use App\Http\Controllers\Controller;
use App\Models\MataKuliah;
use Illuminate\Http\Request;

class MataKuliahController extends Controller
{
    public function index(Request $request)
    {
        $perPage = max(1, min((int) $request->query('per_page', 10), 50));
        $search = $request->query('search');

        $mataKuliahs = MataKuliah::query()
            ->when($search, function ($query, $search) {
                $query->where('kode_mk', 'like', "%{$search}%")
                    ->orWhere('nama_mk', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Mata kuliah fetched successfully',
            'data' => $mataKuliahs->items(),
            'meta' => [
                'current_page' => $mataKuliahs->currentPage(),
                'last_page' => $mataKuliahs->lastPage(),
                'per_page' => $mataKuliahs->perPage(),
                'total' => $mataKuliahs->total(),
            ],
        ]);
    }

    public function store(StoreMataKuliahRequest $request)
    {
        $mataKuliah = MataKuliah::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Mata kuliah created successfully',
            'data' => $mataKuliah,
        ], 201);
    }

    public function show($id)
    {
        $mataKuliah = MataKuliah::find($id);

        if (! $mataKuliah) {
            return $this->notFoundResponse();
        }

        return response()->json([
            'success' => true,
            'message' => 'Mata kuliah fetched successfully',
            'data' => $mataKuliah,
        ]);
    }

    public function update(UpdateMataKuliahRequest $request, $id)
    {
        $mataKuliah = MataKuliah::find($id);

        if (! $mataKuliah) {
            return $this->notFoundResponse();
        }

        $mataKuliah->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Mata kuliah updated successfully',
            'data' => $mataKuliah->fresh(),
        ]);
    }

    public function destroy($id)
    {
        $mataKuliah = MataKuliah::find($id);

        if (! $mataKuliah) {
            return $this->notFoundResponse();
        }

        $mataKuliah->delete();

        return response()->json([
            'success' => true,
            'message' => 'Mata kuliah deleted successfully',
            'data' => null,
        ]);
    }

    private function notFoundResponse()
    {
        return response()->json([
            'success' => false,
            'message' => 'Mata kuliah not found',
            'errors' => [],
        ], 404);
    }
}
