<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        if (User::where('email', 'admin@gmail.com')->doesntExist()) {
            $admin = User::create([
                'name' => 'Admin',
                'email' => 'admin@gmail.com',
                'password' => bcrypt('password')
            ]);
            $admin->assignRole('admin');
        }

        if (User::where('email', 'customer@gmail.com')->doesntExist()) {
            $customer = User::create([
                'name' => 'Customer',
                'email' => 'customer@gmail.com',
                'password' => bcrypt('password')
            ]);
            $customer->assignRole('customer');
        }
    }
}
