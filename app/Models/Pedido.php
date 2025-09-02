<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pedido extends Model
{
    protected $table = 'pedido';
    public $timestamps = false;
    protected $fillable = [
        'Producto',
        'Cliente',
        'Presentacion',
        'Sector',
        'Tipo_Producto',
        'Zona_Venta',
        'Precio_Unitario',
        'Precio_Final',
        'IVA',
        'Fecha',
        'Total_Pedido'
    ];
}
