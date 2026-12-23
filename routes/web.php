<?php

use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Auth\AdminLoginController;
use App\Http\Controllers\Auth\CustomerLoginController;
use App\Http\Controllers\Auth\CustomerRegisterController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\Customer\DashboardController as CustomerDashboardController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\VenueController;
use Illuminate\Support\Facades\Route;

// ================================
// PUBLIC PAGES
// ================================

Route::get('/', [HomeController::class, 'index'])
    ->name('home');

Route::get('/venues', [VenueController::class, 'index'])
    ->name('venues.index');

Route::get('/venues/{slug}', [VenueController::class, 'show'])
    ->name('venues.show');


// ================================
// CUSTOMER DASHBOARD
// ================================

Route::get('/customer/dashboard', [CustomerDashboardController::class, 'index'])
    ->middleware(['auth', 'role:customer'])
    ->name('customer.dashboard');


// ================================
// ADMIN DASHBOARD
// ================================

Route::get('/admin', [AdminDashboardController::class, 'index'])
    ->middleware(['auth', 'role:admin'])
    ->name('admin.dashboard');


// ================================
// GUEST AUTHENTICATION
// ================================

Route::middleware('guest')->group(function (): void {

    // Customer Login
    Route::get('/login', [CustomerLoginController::class, 'create'])
        ->name('login');

    Route::post('/login', [CustomerLoginController::class, 'store']);

    // Customer Register
    Route::get('/register', [CustomerRegisterController::class, 'create'])
        ->name('register');

    Route::post('/register', [CustomerRegisterController::class, 'store']);

    // Admin Login
    Route::get('/admin/login', [AdminLoginController::class, 'create'])
        ->name('admin.login');

    Route::post('/admin/login', [AdminLoginController::class, 'store']);
});


// ================================
// AUTHENTICATED ROUTES
// ================================

// Logout
Route::post('/logout', [CustomerLoginController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

// Customer Booking
Route::post('/bookings', [BookingController::class, 'store'])
    ->middleware(['auth', 'role:customer'])
    ->name('bookings.store');
