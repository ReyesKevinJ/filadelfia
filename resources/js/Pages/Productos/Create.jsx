import ProductForm from "@/Components/ProductFrom";
import PanelLayout from "@/Layouts/PanelLayout";
import { Head } from "@inertiajs/react";

export default function Create() {
    return (
        <PanelLayout>
            <Head title="Crear Producto" />
            <ProductForm  />
        </PanelLayout>
    );
}
