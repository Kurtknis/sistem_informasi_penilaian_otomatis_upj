<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Api\StoreNilaiRequest;
use App\Http\Requests\Api\UpdateNilaiRequest;
use App\Http\Controllers\Controller;
use App\Models\Nilai;
use Illuminate\Http\Request;

class NilaiController extends Controller
{
    public function index(Request $request)
    {
        $perPage = max(1, min((int) $request->query('per_page', 10), 50));
        $search = $request->query('search');
        $mataKuliahId = $request->query('mata_kuliah_id');

        $nilais = Nilai::query()
            ->with(['mahasiswa', 'mataKuliah'])
            ->when($search, function ($query, $search) {
                $query->whereHas('mahasiswa', function ($mahasiswaQuery) use ($search) {
                    $mahasiswaQuery->where('nama', 'like', "%{$search}%")
                        ->orWhere('nim', 'like', "%{$search}%");
                });
            })
            ->when($mataKuliahId, function ($query, $mataKuliahId) {
                $query->where('mata_kuliah_id', $mataKuliahId);
            })
            ->latest()
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Nilai fetched successfully',
            'data' => $nilais->items(),
            'meta' => [
                'current_page' => $nilais->currentPage(),
                'last_page' => $nilais->lastPage(),
                'per_page' => $nilais->perPage(),
                'total' => $nilais->total(),
            ],
        ]);
    }

    public function store(StoreNilaiRequest $request)
    {
        $payload = $this->withCalculatedGrade($request->validated());
        $nilai = Nilai::create($payload)->load(['mahasiswa', 'mataKuliah']);

        return response()->json([
            'success' => true,
            'message' => 'Nilai created successfully',
            'data' => $nilai,
        ], 201);
    }

    public function show($id)
    {
        $nilai = Nilai::with(['mahasiswa', 'mataKuliah'])->find($id);

        if (! $nilai) {
            return $this->notFoundResponse();
        }

        return response()->json([
            'success' => true,
            'message' => 'Nilai fetched successfully',
            'data' => $nilai,
        ]);
    }

    public function update(UpdateNilaiRequest $request, $id)
    {
        $nilai = Nilai::find($id);

        if (! $nilai) {
            return $this->notFoundResponse();
        }

        $nilai->update($this->withCalculatedGrade($request->validated()));

        return response()->json([
            'success' => true,
            'message' => 'Nilai updated successfully',
            'data' => $nilai->fresh(['mahasiswa', 'mataKuliah']),
        ]);
    }

    public function destroy($id)
    {
        $nilai = Nilai::find($id);

        if (! $nilai) {
            return $this->notFoundResponse();
        }

        $nilai->delete();

        return response()->json([
            'success' => true,
            'message' => 'Nilai deleted successfully',
            'data' => null,
        ]);
    }

    private function withCalculatedGrade(array $payload): array
    {
        $payload['nilai_huruf'] = Nilai::calculateNilaiHuruf((int) $payload['nilai_angka']);

        return $payload;
    }

    private function notFoundResponse()
    {
        return response()->json([
            'success' => false,
            'message' => 'Nilai not found',
            'errors' => [],
        ], 404);
    }
}
