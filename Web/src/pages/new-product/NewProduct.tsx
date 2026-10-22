import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify"
import type { DraftProduct } from "../../types/types.ts";
import type { ProductFormValues } from "../../form/product.schema.ts";
import { productSchema } from "../../form/product.schema.ts";
import { getCategories } from "../../services/api/categories.service.ts";
import { createProduct } from "../../services/api/product.service.ts";
import ProductForm from "../../components/product-form/Product-Form.tsx";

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

const NewProduct = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState< { id: string; name: string } [] > ([]);
    const [errors, setErrors] = useState<Partial<ProductFormValues>>({});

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
        const result = productSchema.safeParse(formData);

        if (!result.success) {
            const newErrors = result.error.issues.reduce(
                (acc, issue) => {
                    const key = issue.path[0] as keyof ProductFormValues;

                    acc[key] ??= issue.message;

                    return acc;
                },
                {} as Partial<ProductFormValues>,
            );
            return setErrors(newErrors);
        }

        setErrors({});

        try {
            const response = await createProduct(result.data);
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
            errors={errors}
        />
    );
};

export default NewProduct;