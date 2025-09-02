import React from 'react';
import {
  PlusIcon,
  EyeIcon,
  PrinterIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';

const ActionButtons = ({ items }) => {
    const selectedCount = items.length;
     const { delete: deletePedido } = useForm();
    const handleDeleteItems = (ids) => {
        if (confirm('¿Está seguro de borrar los pedidos seleccionados?')) {
            ids.forEach(id => deletePedido(route('pedidos.destroy', id)));
        }
    };
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <a href={route('pedidos.create')} className="flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 shadow-sm hover:shadow-md font-medium">
        <PlusIcon className="w-5 h-5 mr-2" />
        Realizar Nuevo Pedido
      </a>

      <button className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm hover:shadow-md font-medium">
        <EyeIcon className="w-5 h-5 mr-2" />
        Ver Pedido Actual
      </button>

      <button
        className={`flex items-center justify-center px-4 py-2 rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md font-medium ${
          selectedCount > 0
            ? 'bg-green-600 text-white hover:bg-green-700'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
        disabled={selectedCount === 0}
      >
        <PrinterIcon className="w-5 h-5 mr-2" />
        Imprimir Selección {selectedCount > 0 && `(${selectedCount})`}
          </button>
          <button onClick={() => handleDeleteItems(items)} className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-sm hover:shadow-md font-medium">
            <TrashIcon className="w-5 h-5 mr-2" />
            Borrar artículos seleccionados
          </button>
    </div>
  );
};

export default ActionButtons;
