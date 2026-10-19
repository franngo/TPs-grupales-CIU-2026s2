import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import type { Category, DraftProduct, Usuario } from "../../types/types.ts";
import {
	editProduct,
	getProductById,
} from "../../services/api/product.service.ts";
import { getCategories } from "../../services/api/categories.service.ts";
import ProductForm from "../../components/product-form/Product-Form.tsx";

interface EditProductProps {
	user: Usuario | null;
}

const EditProduct = ({ user }: EditProductProps) => {
	const { productId } = useParams<{ productId: string }>();
	const navigate = useNavigate();

	const [categories, setCategories] = useState<Category[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [initialData, setInitialData] = useState<DraftProduct | null>(null);

	useEffect(() => {
		if (!productId) return;

		const fetchData = async () => {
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
				console.error("Error al cargar los datos", error);
			} finally {
				setIsLoading(false);
			}
		};
		fetchData();
	}, [productId, user, navigate]);

	if (isLoading || !initialData) return <h2>Cargando editor...</h2>;

	const handleSubmit = async (formData: DraftProduct) => {
		if (!productId) return;

		try {
			await editProduct(productId, formData);
			toast.success("Producto editado exitosamente");
			navigate(`/product/${productId}`);
		} catch (error) {
			console.error("Error al editar:", error);
			toast.error("Hubo un error al guardar los cambios.");
		}
	};

	return (
		<ProductForm
			title="Editar Producto"
			submitText="Guardar Cambios"
			initialData={initialData}
			categories={categories}
			onSubmit={handleSubmit}
		/>
	);
};

export default EditProduct;