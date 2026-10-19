import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify"
import type { DraftProduct } from "../../types/types.ts";
import { getCategories } from "../../services/api/categories.service.ts";
import { createProduct } from "../../services/api/product.service.ts";
import { newProductSchema } from "../../form/new-product.schema.ts";
import ProductForm from "../../components/product-form/Product-Form.tsx";

const NewProduct = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState< { id: string; name: string } [] > ([]);

    const initialData: DraftProduct = {
        title: "",
        description: "",
        price: 1,
        stock: 1,
        categoryId: "",
        images: [],
        characteristics: [],
        shipping: { price: 0 },
    };

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response = await getCategories();
                setCategories(response);
            } catch (error) {
                console.error("Error al cargar las categorias", error);
                toast.error("No se pudieron cargar las categorías, intentelo mas tarde.");
            }
        };
        loadCategories();
    },[]);

    const handleSubmit = async (formData: DraftProduct) => {
        const validation = newProductSchema.safeParse(formData);

        if (!validation.success) {
            const errorMessage = validation.error.errors[0].message;
            toast.error(errorMessage);
            return;
        }

        try {
            const response = await createProduct(validation.data);
            toast.success("Producto creado exitosamente");
            navigate(`/product/${response.data.id}`);
        } catch (error) {
            console.error("Error al crear el producto", error);
            toast.error("No se pudo crear el producto. Revisa los datos o intenta más tarde.");
        }
    };

    return (
        <ProductForm
            title="Nuevo Producto"
            submitText="Crear"
            initialData={initialData}
            categories={categories}
            onSubmit={handleSubmit}
        />
    );
};

export default NewProduct;