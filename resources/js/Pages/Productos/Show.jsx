
import SearchBar from "@/Components/SearchBar";
import SystemInfo from "@/Components/SystemInfo";
import PanelLayout from "@/Layouts/PanelLayout";
import { EyeIcon, PlusIcon, PrinterIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Show() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItems, setSelectedItems] = useState([]);
    const selectedCount = selectedItems.length;
    const { delete: deleteProducto } = useForm();
    const handleDeleteItems = (ids) => {
        if (confirm('¿Está seguro de borrar los productos seleccionados?')) {
            ids.forEach(id => deleteProducto(route('productos.destroy', id)));
        }
    };
      const handleSearch = (term) => {
        setSearchTerm(term);
      };

      const handleItemSelect = (itemId) => {
        setSelectedItems(prev =>
          prev.includes(itemId)
            ? prev.filter(id => id !== itemId)
            : [...prev, itemId]
        );
      };

      const handleSelectAll = (items) => {
        setSelectedItems(items.map(item => item.id));
      };

      const handleClearSelection = () => {
        setSelectedItems([]);
      };
    return (
        <PanelLayout>
            <Head title="Productos comestibles" />
            <main className="p-4 lg:p-6">
                {/* Company Logo Section */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="mb-4 lg:mb-0">
                        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                        FILADELFIA
                        </h1>
                        <p className="text-blue-600 text-lg font-semibold">Food Company</p>
                    </div>
                    <SystemInfo />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                    <a href={route('productos.create')} className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-sm hover:shadow-md font-medium">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Nuevo Producto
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
                    <button onClick={() => handleDeleteItems(selectedItems)} className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-sm hover:shadow-md font-medium">
                        <TrashIcon className="w-5 h-5 mr-2" />
                        Borrar artículos seleccionados
                    </button>
                </div>

                {/* Search and Filters */}
                <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                    <SearchBar onSearch={handleSearch} />
                </div>
                <div className="flex justify-center items-center bg-yellow-300 rounded-lg p-2 bg-opacity-40 font-bold">
                    <p>No hay data</p>
                </div>
            </main>

        </PanelLayout>
    );
}
