import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import type { Category, DraftProduct, Usuario } from "../../types/types.ts";
import type { ProductFormValues } from "../../form/product.schema.ts";
import { productSchema } from "../../form/product.schema.ts";
import {
	editProduct,
	getProductById,
} from "../../services/api/product.service.ts";
import { getCategories } from "../../services/api/categories.service.ts";
import ProductForm from "../../components/product-form/Product-Form.tsx";
import { NoResults } from '../../components/';

interface EditProductProps {
	user: Usuario | null;
}

const EditProduct = ({ user }: EditProductProps) => {
	const { productId } = useParams<{ productId: string }>();
	const navigate = useNavigate();

	const [categories, setCategories] = useState<Category[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [initialData, setInitialData] = useState<DraftProduct | null>(null);
	const [errors, setErrors] = useState<Partial<ProductFormValues>>({});
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!productId) return;

		const fetchData = async () => {
			setIsLoading(true);
			try {
				const [productResponse, categoriesResponse] = await Promise.all([
					getProductById(productId),
					getCategories(),
				]);

				const p = productResponse.data;

				if (p?.owner?.id !== user?.id) {
					toast.error("No tenés permisos para editar este producto.");
					navigate("/login");
					return;
				}

				setCategories(categoriesResponse);

				setInitialData({
					title: p.title || "",
					description: p.description || "",
					price: p.price || 0,
					stock: p.stock || 0,
					categoryId: p.category?.id || "",
					images: p.images || [],
					characteristics: p.characteristics || [],
					shipping: { price: p.shipping?.price || 0 },
				});
			} catch (error) {
				setError(error.message);
			} finally {
				setIsLoading(false);
			}
		};
		fetchData();
	}, [productId, user, navigate]);

	if (isLoading) return <h2>Cargando editor...</h2>;

	if (error) {
        return (
            <NoResults
                title="El producto que querías editar no existe"
                message={"Verificá que el nombre sea correcto."}
            />
        );
    }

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

		if (!productId) return;

		try {
			await editProduct(productId, result.data);
			toast.success("Producto editado exitosamente");
			navigate(`/product/${productId}`);
		} catch (error) {
			if (error.response) {
				const errorMessage = error.response.data.error;
				toast.error(errorMessage);
				return;
			}

			//default:
			toast.error("Hubo un error al guardar los cambios");
		}
	};

	return (
		<ProductForm
			title="Editar Producto"
			submitText="Guardar Cambios"
			initialData={initialData}
			categories={categories}
			onSubmit={handleSubmit}
			errors={errors}
		/>
	);
};

export default EditProduct;