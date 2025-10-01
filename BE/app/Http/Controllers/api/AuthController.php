<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(LoginRequest $req)
    {
        $credentials = $req->validated();

        if (!Auth::attempt($credentials)) {
            return $this->errorMessage("Login failed", "Invalid credentials", 401);
        }

        $user = Auth::user();

        if (request()->expectsJson()) {
            $token = $user->createToken('apiToken')->plainTextToken;
            return $this->messageData("Login successful", [
                'user' => $user,
                'token' => $token
            ]);
        } else {
            Auth::guard('web')->login($user);
            request()->session()->regenerate();
            return $this->messageData("Login successful", $user);
        }
    }

    public function logout(Request $req) {
        if($req->expectsJson()) {
            $req->user()->currentAccessToken()->delete();
            return $this->messageData("Logout successful");
        } else {
            auth()->guard('web')->logout();
            $req->session()->invalidate();
            $req->session()->regenerateToken();
            return $this->messageData("Logout successful");
        }
    }

    public function me(Request $req) {
        return $this->messageData("User retrieved", $req->user());
    }
}
