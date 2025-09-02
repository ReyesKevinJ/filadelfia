<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Producto extends Model
{
    protected $table = 'producto';
    protected $fillable = [
        'Producto',
        'Fecha',
        'Marca',
        'Presentacion',
        'Sector',
        'Tipo_Producto',
        'Zona_Venta',
        'Porc_Zona',
        'Precio_Unitario',
        'Precio_Final',
        'IVA',
    ];
    public $timestamps = false;
}
