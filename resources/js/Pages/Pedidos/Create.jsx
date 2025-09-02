import CreateOrderView from "@/Components/CreateOrderView";
import PanelLayout from "@/Layouts/PanelLayout";
import { Head } from "@inertiajs/react";

export default function Create({ productos }) {
    return (
        <PanelLayout>
            <Head title="Hacer Pedido" />
            <CreateOrderView allProducts={productos} />
        </PanelLayout>
    );
}
