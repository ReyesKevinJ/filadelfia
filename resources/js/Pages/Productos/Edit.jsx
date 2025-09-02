import ProductForm from "@/Components/ProductFrom";
import PanelLayout from "@/Layouts/PanelLayout";
import { Head } from "@inertiajs/react";

export default function Edit({ producto }) {
    return (
        <PanelLayout>
            <Head title="Editar Producto" />
            <ProductForm product={producto} edit={true} />
        </PanelLayout>
    );
}
