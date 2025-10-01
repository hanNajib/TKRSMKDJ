<?php

use App\Http\Controllers\api\AuthController;
use App\Http\Controllers\api\CategoriesController;
use App\Http\Controllers\api\NewsController;
use App\Http\Controllers\api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

//------------------------------------------------------
// ------------- Authentication Routes -----------------
//------------------------------------------------------
Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login'])->middleware(['web', 'hybirdCsrf']);
    Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('me', [AuthController::class, 'me'])->middleware('auth:sanctum');
});

//------------------------------------------------------
// ------------------ News Routes ----------------------
//------------------------------------------------------
Route::prefix('news')->group(function () {
    Route::get('/', [NewsController::class, 'index']);
    Route::get('/drafts', [NewsController::class, 'drafts'])->middleware('auth:sanctum');
    Route::get('/my-news', [NewsController::class, 'myNews'])->middleware('auth:sanctum');
    Route::get('/{id}', [NewsController::class, 'show']);
    Route::post('/', [NewsController::class, 'store'])->middleware('auth:sanctum');
    Route::put('/{id}', [NewsController::class, 'update'])->middleware('auth:sanctum');
    Route::delete('/{id}', [NewsController::class, 'destroy'])->middleware('auth:sanctum');
});

//------------------------------------------------------
// ---------------- Categories Routes -------------------
//------------------------------------------------------
Route::prefix('categories')->middleware(['auth:sanctum'])->group(function () {
    Route::get('/', [CategoriesController::class, 'index']);
    Route::middleware('role:admin')->group(function() {
        Route::post('/', [CategoriesController::class, 'store']);
        Route::put('/{id}', [CategoriesController::class, 'update']);
        Route::delete('/{id}', [CategoriesController::class, 'destroy']);
    });
}); 


//------------------------------------------------------
// ------------------- Users Routes ---------------------
//------------------------------------------------------
Route::prefix('users')->middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/', [UserController::class, 'index']);
    Route::get('/{id}', [UserController::class, 'show']);
    Route::post('/', [UserController::class, 'store']);
    Route::put('/{id}', [UserController::class, 'update']);
    Route::delete('/{id}', [UserController::class, 'destroy']);
    Route::post('/{id}/restore', [UserController::class, 'restore']);
});

