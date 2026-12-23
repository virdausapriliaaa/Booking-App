<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CustomerRegisterController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/CustomerRegister');
    }

    public function store(RegisterRequest $request): RedirectResponse
    {
        $user = User::create($request->validated());

        // Public registration can only ever create customers. The role is
        // assigned by the server and is not accepted from the request.
        $user->forceFill(['role' => User::ROLE_CUSTOMER])->save();

        Auth::login($user);

        $request->session()->regenerate();

        return redirect()->intended('/customer/dashboard');
    }
}
