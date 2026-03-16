<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;
use App\Models\User;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);
        $email = "common-user-01@gmail.com";
        $name = explode('@', $email)[0];
        $password = "password123456";
        User::create([
            'name' => $name,
            'email' => $email,
            'fullName' => 'Test Name',
            'bio' => 'Test Bio',
            'gender' => 'male',
            'dob' => '1997-01-29',
            'notifications' => 1,
            'password' => Hash::make($password),
        ]);
    }
}
