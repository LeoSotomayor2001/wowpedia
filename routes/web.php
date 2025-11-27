<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/auth/login', [AuthController::class, 'loginPage'])->name('login');
Route::get('/auth/register', [AuthController::class, 'registerPage'])->name('register');

