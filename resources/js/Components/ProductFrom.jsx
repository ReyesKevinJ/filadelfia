import React, { useState, useEffect } from 'react';
import {
  XMarkIcon,
  PhotoIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';

const ProductForm = ({  product = null , edit = false }) => {

  const { data, setData, post,put, processing, errors, } = useForm({
    Producto: product?.Producto || '',
    Marca: product?.Marca || '',
    Presentacion: product?.Presentacion || '',
    Sector: product?.Sector || '',
    Tipo_Producto: product?.Tipo_Producto || '',
    Zona_Venta: product?.Zona_Venta || '',
    Porc_Zona: product?.Porc_Zona || 0,
    Precio_Unitario: product?.Precio_Unitario || 0,
    Precio_Final: product?.Precio_Final || 0,
    IVA: product?.IVA || 0,
    Fecha: product?.Fecha || '',
  });
  const [isLoading, setIsLoading] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (edit) {
      put(route('productos.update', product.id));
    } else {
      post(route('productos.store'));
    }
  };

  return (
    <div className="  flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700">
          <h2 className="text-xl font-semibold text-white">
            {product ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              {/* Nombre */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Producto *
                </label>
                <input
                  type="text"
                  name="producto"
                  value={data.Producto}
                  onChange={(e) => setData('Producto', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.Producto ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ej: Arroz Correntino x 500g"
                  required
                />
                {errors.Producto && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.Producto}
                  </p>
                )}
              </div>

              {/* Categoría */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Marca *
                </label>
                 <input
                  type="text"
                  name="marca"
                  value={data.Marca}
                  onChange={(e) => setData('Marca', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.Marca ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ej: San Pedro"
                  required
                />
                {errors.Marca && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.Marca}
                  </p>
                )}
              </div>

              {/* Precio y Stock */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio Unitario *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-500">$</span>
                    <input
                      type="number"
                      name="precioUnitario"
                      value={data.Precio_Unitario}
                      onChange={(e) => setData('Precio_Unitario', e.target.value)}
                      step="0.01"
                      min="0"
                      className={`w-full pl-8 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                        errors.precioUnitario ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  {errors.precioUnitario && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.precioUnitario}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio Final *
                  </label>
                  <input
                    type="number"
                    name="precio_final"
                    value={data.Precio_Final}
                    onChange={(e) => setData('Precio_Final', e.target.value)}
                    step="0.01"
                    min="0"
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                      errors.precio_final ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="0.00"
                    required
                  />
                  {errors.precio_final && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.precio_final}
                    </p>
                  )}
                </div>
              </div>

              {/* Unidad de Medida */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Porcentaje de Zona *
                </label>
                 <input
                  type="number"
                  name="porc_zona"
                  value={data.Porc_Zona}
                  onChange={(e) => setData('Porc_Zona', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ej: 100"
                  required
                />
                {errors.Porc_Zona && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.Porc_Zona}
                  </p>
                )}
              </div>
              {/* Tipo de producto */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de producto *
                </label>
                 <input
                  type="text"
                  name="tipo_producto"
                  value={data.Tipo_Producto}
                  onChange={(e) => setData('Tipo_Producto', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ej: Arroz Correntino"
                />
                {errors.Tipo_Producto && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.Tipo_Producto}
                  </p>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* Descripción */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Presentacion *
                </label>
                 <input
                  type="text"
                  name="presentacion"
                  value={data.Presentacion}
                  onChange={(e) => setData('Presentacion', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ej: 400g"
                  required
                />
                {errors.Presentacion && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.Presentacion}
                  </p>
                )}
              </div>

              {/* Precio Final */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Zona de Venta *
                </label>
                 <input
                  type="text"
                  name="zona_venta"
                  value={data.Zona_Venta}
                  onChange={(e) => setData('Zona_Venta', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300'
                  }`}
                                  placeholder="Ej: Corrientes"
                                  required
                                />
                                {errors.Zona_Venta && (
                                  <p className="mt-1 text-sm text-red-600 flex items-center">
                                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                                    {errors.Zona_venta}
                                  </p>
                                )}
              </div>

              {/* IVA */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  IVA *
                </label>
                 <input
                  type="number"
                  name="iva"
                  value={data.IVA}
                  onChange={(e) => setData('IVA', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ej: 10"
                  required
                />
                {errors.IVA && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.IVA}
                  </p>
                )}
              </div>
              {/* Sector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sector *
                </label>
                 <input
                  type="text"
                  name="sector"
                  value={data.Sector}
                  onChange={(e) => setData('Sector', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ej: Comestibles"
                  required
                />
                {errors.Sector && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.Sector}
                  </p>
                )}
              </div>

              {/* Fecha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha *
                </label>
                 <input
                  type="date"
                  name="fecha"
                  value={data.Fecha}
                  onChange={(e) => setData('Fecha', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200 ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300'
                  }`}
                                  placeholder="Ej: 2022-08-01"
                                />
                                {errors.Fecha && (
                                  <p className="mt-1 text-sm text-red-600 flex items-center">
                                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                                    {errors.Fecha}
                                  </p>
                                )}
              </div>


            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium flex items-center"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Guardando...
                </>
              ) : (
                <>
                  <CheckCircleIcon className="w-4 h-4 mr-2" />
                  {product ? 'Actualizar' : 'Crear'} Producto
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
