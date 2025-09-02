import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  MinusIcon,
  ShoppingCartIcon,
  XMarkIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';

const CreateOrderView = ({ allProducts }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [orderItems, setOrderItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const { data, setData, post, processing,transform } = useForm({
    Cliente: '',
    FechaEntrega: '',
    Observaciones: '',
      Cuit: '',
      Items: []
  });

  const filteredProducts = allProducts.filter(product =>
    product.Producto.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToOrder = (product) => {
    setOrderItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, cantidad: 1 }];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromOrder(productId);
      return;
    }

    setOrderItems(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, cantidad: newQuantity }
          : item
      )
    );
  };

  const removeFromOrder = (productId) => {
    setOrderItems(prev => prev.filter(item => item.id !== productId));
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => total + (item.Precio_Final * item.cantidad), 0);
  };

    const handleSubmitOrder = (e) => {
        e.preventDefault();

        if (orderItems.length === 0) {
            alert("Debe agregar al menos un producto al pedido");
            return;
        }

        if (!data.Cliente.trim()) {
            alert("Debe especificar el cliente");
            return;
        }

        transform((data) => ({
            ...data,
            Items: orderItems,
        }));
        post(route("pedidos.store"));
    };




  return (
    <div className="flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-green-600 to-green-700">
          <h2 className="text-xl font-semibold text-white flex items-center">
            <ShoppingCartIcon className="w-6 h-6 mr-2" />
            Crear Nuevo Pedido
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row h-[calc(95vh-80px)]">
          {/* Left Panel - Product Selection */}
          <div className="lg:w-2/3 p-6 border-r border-gray-200 overflow-y-auto">
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <div className="relative flex-1">
                  <MagnifyingGlassIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar productos..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredProducts.map(product => {
                const orderItem = orderItems.find(item => item.id === product.id);
                const quantityInOrder = orderItem ? orderItem.cantidad : 0;

                return (
                  <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 text-sm leading-tight mb-1">
                          {product.Producto}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">{product.Precentacion}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-blue-600">
                            ${product.Precio_Final.toLocaleString('es-AR')}
                          </span>
                          <span className="text-xs text-gray-500">
                            Precio Unitario: ${product.Precio_Unitario.toLocaleString('es-AR')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      {quantityInOrder > 0 ? (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(product.id, quantityInOrder - 1)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors duration-200"
                          >
                            <MinusIcon className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg font-medium min-w-[3rem] text-center">
                            {quantityInOrder}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, quantityInOrder + 1)}
                            className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors duration-200"
                          >
                            <PlusIcon className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToOrder(product)}
                          className="flex items-center px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-medium"
                        >
                          <PlusIcon className="w-4 h-4 mr-1" />
                          Agregar
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel - Order Summary */}
          <div className="lg:w-1/3 p-6 bg-gray-50 overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <ShoppingCartIcon className="w-5 h-5 mr-2" />
              Resumen del Pedido
            </h3>

            {/* Order Info */}
            <div className="mb-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cliente *
                </label>
                <input
                  type="text"
                  value={data.Cliente}
                  onChange={(e) => setData('Cliente', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Nombre del cliente"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cuit *</label>
                <input
                  type="text"
                  value={data.Cuit}
                  onChange={(e) => setData('Cuit', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Cuit del cliente (con guiones)"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Entrega
                </label>
                <input
                  type="date"
                  value={data.FechaEntrega}
                  onChange={(e) => setData('FechaEntrega', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  required
                />
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">
                Productos ({orderItems.length})
              </h4>

              {orderItems.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <ShoppingCartIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No hay productos en el pedido</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {orderItems.map(item => (
                    <div key={item.id} className="bg-white p-3 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-medium text-gray-900 text-sm leading-tight flex-1">
                          {item.Producto}
                        </h5>
                        <button
                          onClick={() => removeFromOrder(item.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors duration-200 ml-2"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors duration-200"
                          >
                            <MinusIcon className="w-3 h-3" />
                          </button>
                          <input
                            type="number"
                            value={item.cantidad}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                            min="1"
                            max={item.stock}
                            className="w-16 px-2 py-1 border border-gray-300 rounded text-center text-sm focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                            className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors duration-200"
                          >
                            <PlusIcon className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">
                            ${(item.Precio_Final * item.cantidad).toLocaleString('es-AR')}
                          </p>
                          <p className="text-xs text-gray-500">
                            ${item.Precio_Final.toLocaleString('es-AR')} c/u
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Observaciones */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Observaciones
              </label>
              <textarea
                value={data.Observaciones}
                onChange={(e) => setData('Observaciones', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Notas adicionales del pedido..."
              />
            </div>

            {/* Total */}
            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Subtotal:</span>
                <span className="font-medium">${calculateTotal().toLocaleString('es-AR')}</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold text-gray-900">
                <span>Total:</span>
                <span>${calculateTotal().toLocaleString('es-AR')}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handleSubmitOrder}
                disabled={isLoading || orderItems.length === 0}
                className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Creando Pedido...
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    Crear Pedido
                  </>
                )}
              </button>

              <a
                href="/pedidos"
                className="w-full px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-200 font-medium"
              >
                Cancelar
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateOrderView;

