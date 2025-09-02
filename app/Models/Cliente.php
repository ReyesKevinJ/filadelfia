<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cliente extends Model
{
    protected $table = 'cliente';
    protected $fillable = [
        'id_cliente',
        'Cliente',
        'Cuit',
        'Direccion',
        'Telefono',
        'Mail',
        'Zona_Venta',
        'Pass',
    ];
    public $timestamps = false;
}
