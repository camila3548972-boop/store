<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Product::create([
            'name' => 'iPhone 15 Pro',
            'description' => '256GB, Natural Titanium',
            'price' => 999,
            'image' => 'https://www.apple.com/v/iphone-15-pro/c/images/overview/design/design_hero_1__c8v65ja05wpe_large.jpg',
            'category_id' => 1,
            'user_id' => 1,
            'stock' => 100,
        ]);
    }
}
