
import ActionButtons from "@/Components/ActionButtons";
import DataTablePedido from "@/Components/DataTablePedido";
import SearchBar from "@/Components/SearchBar";
import SystemInfo from "@/Components/SystemInfo";
import PanelLayout from "@/Layouts/PanelLayout";
import { EyeIcon, PlusIcon, PrinterIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Index({ pedidos }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItems, setSelectedItems] = useState([]);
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

               <ActionButtons items={selectedItems} />

                {/* Search and Filters */}
                <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                    <SearchBar onSearch={handleSearch} />
                </div>

                {/* Data Table */}
                <DataTablePedido
                    allData={pedidos}
                    searchTerm={searchTerm}
                    selectedItems={selectedItems}
                    onItemSelect={handleItemSelect}
                    onSelectAll={handleSelectAll}
                    onClearSelection={handleClearSelection}
                />
            </main>

        </PanelLayout>
    );
}
