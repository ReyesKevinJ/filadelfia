<?php

namespace App\Http\Controllers;

use App\Models\Pedido;
use App\Models\Producto;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PedidoController extends Controller
{
    public function index()
    {
        $pedidos = Pedido::orderBy('id', 'desc')->get();
        return Inertia::render('Pedidos/Index', [
            'pedidos' => $pedidos,
        ]);
    }

    public function create()
    {
        $productos = Producto::orderBy('id', 'desc')->get();
        return Inertia::render('Pedidos/Create', [
            'productos' => $productos,
        ]);
    }

    public function show($id)
    {
        $pedido = Pedido::find($id);
        return Inertia::render('Pedidos/Show', [
            'pedido' => $pedido,
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'Cliente' => 'required|string|max:30',
            'FechaEntrega' => 'required|date',
            'Cuit' => 'required|string|max:30',
            'Items' => 'required|array',
        ]);
        foreach ($request->Items as $item) {
            $pedido = new Pedido();
            $pedido->Cuit = $request->Cuit;
            $pedido->Producto = $item['Producto'];
            $pedido->Cliente = $request->Cliente;
            $pedido->Presentacion = $item['Presentacion'];
            $pedido->Sector = $item['Sector'];
            $pedido->Tipo_Producto = $item['Tipo_Producto'];
            $pedido->Zona_Venta = $item['Zona_Venta'];
            $pedido->Precio_Unitario = $item['Precio_Unitario'];
            $pedido->Precio_Final = $item['Precio_Final'];
            $pedido->IVA = $item['IVA'];
            $pedido->Fecha = $request->FechaEntrega;
            $pedido->Cantidad = $item['cantidad'];
            $pedido->Total_Pedido = $request['Precio_Final'] * $item['cantidad'];
            $pedido->save();
        }
        return redirect()->route('pedidos.index');
    }

    public function edit($id)
    {
        $pedido = Pedido::find($id);
        return Inertia::render('Pedidos/Edit', [
            'pedido' => $pedido,
        ]);
    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'Producto' => 'string|max:30',
            'Cliente' => 'string|max:30',
            'Presentacion' => 'string|max:20',
            'Sector' => 'string|max:30',
            'Tipo_Producto' => 'string|max:20',
            'Zona_Venta' => 'string|max:30',
            'Precio_Unitario' => 'numeric',
            'Precio_Final' => 'numeric',
            'IVA' => 'numeric',
            'Fecha' => 'date',
            'Total_Pedido' => 'numeric',
        ]);
        $pedido = Pedido::find($id);
        $pedido->Producto = $request->Producto;
        $pedido->Cliente = $request->Cliente;
        $pedido->Presentacion = $request->Presentacion;
        $pedido->Sector = $request->Sector;
        $pedido->Tipo_Producto = $request->Tipo_Producto;
        $pedido->Zona_Venta = $request->Zona_Venta;
        $pedido->Precio_Unitario = $request->Precio_Unitario;
        $pedido->Precio_Final = $request->Precio_Final;
        $pedido->IVA = $request->IVA;
        $pedido->Fecha = $request->Fecha;
        $pedido->Total_Pedido = $request->Total_Pedido;
        $pedido->save();

        return redirect()->route('pedidos.index');
    }

    public function destroy($id)
    {
        $pedido = Pedido::find($id);
        $pedido->delete();

        return redirect()->route('pedidos.index');
    }
}
