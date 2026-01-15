<?php

namespace App\Http\Controllers;

use App\Models\Kerja;
use Illuminate\Http\Request;

class KerjaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $kerjas = Kerja::all();
        return response()->json([
            "massage" => "Berhasil",
            "data" => $kerjas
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
        $validadasi = $request->validate([
            'nama_perusahaan' => 'required|string|max:255',
            'alamat_perusahaan' => 'required|string|max:500',
        ]);
        Kerja::create($validadasi);
        return response()->json([
            'message' => 'Kerja created successfully',
            'data' => $validadasi,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $kerja = Kerja::findOrFail($id);
        return response()->json([
            "massage" => "Berhasil",
            "data" => $kerja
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
        $kerja = Kerja::findOrFail($id);
        $validasi = $request->validate([
            'nama_perusahaan' => 'required|string|max:255',
            'alamat_perusahaan' => 'required|string|max:500',
        ]);
        $kerja->update($validasi);
        return response()->json([
            "massage" => "Berhasil",
            "data" => $kerja
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $kerja = Kerja::findOrFail($id);
        $kerja->delete();
        return response()->json([
            "massage" => "Data $kerja->nama_perusahaan Berhasil Di Hapus",
            "test" => "ini pesan di nano"
        ]);
    }
}
