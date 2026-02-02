<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        if (Category::where('name', 'Mobile')->doesntExist()) {
            Category::create(['name' => 'Mobile']);
        }
        if (Category::where('name', 'Laptop')->doesntExist()) {
            Category::create(['name' => 'Laptop']);
        }
        if (Category::where('name', 'Tablet')->doesntExist()) {
            Category::create(['name' => 'Tablet']);
        }
        if (Category::where('name', 'Watch')->doesntExist()) {
            Category::create(['name' => 'Watch']);
        }

    }
}
