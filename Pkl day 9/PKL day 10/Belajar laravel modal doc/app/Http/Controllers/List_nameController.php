<?php

namespace App\Http\Controllers;

use App\Models\List_Name;
use Illuminate\Http\Request;

class List_nameController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data = List_Name::with('kerja')->get();

        return response()->json([
            'message' => 'Data berhasil diambil',
            'data' => $data,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validasi = $request->validate([
            'nama' => 'required|string|max:255',
            'no_hp' => 'required|string|max:15',
            'kerja_id' => 'required|exists:kerjas,id'
        ]);

        $disimpan = List_Name::create($validasi);

        $disimpan->load('kerja');
        
        return response()->json([
            'message' => 'Data berhasil disimpan',
            'data' => $disimpan,
            'tambahan' => 'by billy'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $jawir = List_Name::find($id);
        if (!$jawir) {
            return response()->json([
                "pesan" => "data tidak ditemukan"
            ]);
        }
        return response()->json([
            'pesan' => 'Data berhasil diambil',
            'data' => $jawir,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validasi = $request->validate([
            'nama' => 'sometimes|required|string|max:255',
            'no_hp' => 'sometimes|required|string|max:15',
        ]);

        $jawa = List_Name::find($id);
        if (!$jawa) {
            return response()->json([
                "pesan" => "data tidak ditemukan"
            ]);
        }

        $jawa->update($validasi);

        return response()->json([
            'message' => 'Data berhasil diupdate',
            'data' => $jawa,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $jawa = List_Name::find($id);
        if (!$jawa) {
            return response()->json([
                "pesan" => "data tidak ditemukan"
            ]);
        }
        $jawa->delete();
        return response()->json([
            "pesan" => "data berhasil dihapus"
        ]);
    }
}
