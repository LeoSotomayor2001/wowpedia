<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function registerPage()
    {
        return Inertia::render('auth/RegisterPage');
    }

    public function loginPage()
    {
        return Inertia::render('auth/LoginPage');
    }
}
