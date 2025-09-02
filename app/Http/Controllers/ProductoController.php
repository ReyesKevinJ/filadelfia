<?php

namespace App\Http\Controllers;

use App\Models\Producto;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductoController extends Controller
{
    public function index()
    {
        $productos = Producto::orderBy('id', 'desc')->get();;
        return Inertia::render('Productos/Index', [
            'productos' => $productos,
        ]);
    }

    public function show($id)
    {
        $producto = Producto::find($id);
        return Inertia::render('Productos/Show', [
            'producto' => $producto,
        ]);
    }

    public function create()
    {
        return Inertia::render('Productos/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'Producto' => 'required|string|max:30',
            'Marca' => 'required|string|max:20',
            'Presentacion' => 'required|string|max:20',
            'Sector' => 'required|string|max:30',
            'Tipo_Producto' => 'required|string|max:20',
            'Zona_Venta' => 'required|string|max:30',
            'Porc_Zona' => 'required|numeric',
            'Precio_Unitario' => 'required|numeric',
            'Precio_Final' => 'required|numeric',
            'IVA' => 'required|numeric',
            'Fecha' => 'required|date',
        ]);
        $producto = new Producto();
        $producto->Producto = $request->Producto;
        $producto->Marca = $request->Marca;
        $producto->Presentacion = $request->Presentacion;
        $producto->Sector = $request->Sector;
        $producto->Tipo_Producto = $request->Tipo_Producto;
        $producto->Zona_Venta = $request->Zona_Venta;
        $producto->Porc_Zona = $request->Porc_Zona;
        $producto->Precio_Unitario = $request->Precio_Unitario;
        $producto->Precio_Final = $request->Precio_Final;
        $producto->IVA = $request->IVA;
        $producto->Fecha = $request->Fecha;
        $producto->save();

        return redirect()->route('productos.index');
    }

    public function edit($id)
    {
        $producto = Producto::find($id);
        return Inertia::render('Productos/Edit', [
            'producto' => $producto,
        ]);
    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'Producto' => 'string|max:30',
            'Marca' => 'string|max:20',
            'Presentacion' => 'string|max:20',
            'Sector' => 'string|max:30',
            'Tipo_Producto' => 'string|max:20',
            'Zona_Venta' => 'string|max:30',
            'Porc_Zona' => 'numeric',
            'Precio_Unitario' => 'numeric',
            'Precio_Final' => 'numeric',
            'IVA' => 'numeric',
            'Fecha' => 'date',
        ]);
        $producto = Producto::find($id);
        $producto->Producto = $request->Producto;
        $producto->Fecha = $request->Fecha;
        $producto->Marca = $request->Marca;
        $producto->Presentacion = $request->Presentacion;
        $producto->Sector = $request->Sector;
        $producto->Tipo_Producto = $request->Tipo_Producto;
        $producto->Zona_Venta = $request->Zona_Venta;
        $producto->Porc_Zona = $request->Porc_Zona;
        $producto->Precio_Unitario = $request->Precio_Unitario;
        $producto->Precio_Final = $request->Precio_Final;
        $producto->IVA = $request->IVA;
        $producto->save();

        return redirect()->route('productos.index');
    }

    public function destroy($id)
    {
        $producto = Producto::find($id);
        $producto->delete();

        return redirect()->route('productos.index');
    }
}
