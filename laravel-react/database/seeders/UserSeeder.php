<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'username' => 'mukudanieru',
            'first_name' => 'John Daniel',
            'last_name' => 'Garan',
            'email' => 'johndan@example.com',
            'password' => 'pogiako123'
        ]);
    }
}
