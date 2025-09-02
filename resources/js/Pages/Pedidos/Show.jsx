
import SearchBar from "@/Components/SearchBar";
import SystemInfo from "@/Components/SystemInfo";
import PanelLayout from "@/Layouts/PanelLayout";
import { EyeIcon, PlusIcon, PrinterIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Head } from "@inertiajs/react";

export default function Show({ pedido }) {

    return (
        <PanelLayout>
            <Head title="Productos comestibles" />
            <main className="p-auto m-14 lg:p-6">
                {/* Card pedido information formmatted ticket*/}

                <div className="bg-white rounded-lg shadow-sm p-10 mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-center">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">Cliente</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    {pedido.Cliente}
                                </h1>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">Pedido</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    {pedido.Producto}
                                </h1>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between ">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">Cantidad</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    {pedido.Cantidad}
                                </h1>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between ">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">Precio Unitario</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    ${pedido.Precio_Unitario}
                                </h1>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between ">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">Precio Final</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    ${pedido.Precio_Final}
                                </h1>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between ">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">IVA</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    {pedido.IVA}
                                </h1>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between ">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">Fecha</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    {pedido.Fecha}
                                </h1>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between ">
                            <div className="mb-4 lg:mb-0">
                                <p className="text-blue-600 text-lg font-semibold">Total Pedido</p>
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                    ${pedido.Precio_Final * pedido.Cantidad}
                                </h1>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

        </PanelLayout>
    );
}
