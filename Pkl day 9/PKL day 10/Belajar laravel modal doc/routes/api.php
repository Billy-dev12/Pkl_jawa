<?php

use App\Http\Controllers\KerjaController;
use App\Http\Controllers\List_nameController;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:10,1')->group(function () {
    Route::apiResource('list-nama', List_nameController::class);
    Route::apiResource('kerjas', KerjaController::class);
});
