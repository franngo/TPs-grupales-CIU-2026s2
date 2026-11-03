import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
	ProductGrid,
	ProductGallery,
	Loading,
	NoResults,
	ProductQuestions,
	ProductSummary,
	ProductCharacteristics,
	ProductDescription
} from "../../components"
import type { Product, Usuario, SimpleProduct } from "../../types/types.ts";
import { getProductById, getRelatedProducts } from "../../services/api/product.service.ts";
import "./ProductId.css";

interface ProductIdProps {
	user: Usuario | null;
	setUser: (user: Usuario | null) => void
}

const ProductId = ({ user ,setUser}: ProductIdProps) => {
	const { id } = useParams<{ id: string }>();
	const [product, setProduct] = useState<Product | null>(null);
	const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [selectedImage, setSelectedImage] = useState<string>("");
	const [isFavorite, setIsFavorite] = useState(false);

	useEffect(() => {
		if (!id) return;

		const fetchProductData = async () => {
			setIsLoading(true);
			try {
				const response = await getProductById(id);
				const p = response.data;
				setProduct(p);
				setSelectedImage(p.images?.[0] || "");

				if (user?.likedProducts) {
					setIsFavorite(user.likedProducts.some((fav: SimpleProduct) => fav.id === p.id));
				}

				try {
					const relatedRes = await getRelatedProducts(p.id);
					setRelatedProducts(relatedRes.data || []);
				} catch (error) {
					//si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
					if (error.response) {
						const errorMessage = error.response.data.error;
						toast.error(errorMessage);
						return;
					}

					//default:
					toast.error("Hubo un error al obtener el producto");
				}

			} catch (error) {

				//si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("Hubo un error al obtener el producto");
			} finally {
				setIsLoading(false);
			}
		};

		fetchProductData();
	}, [id, user]);

	if (isLoading) return <Loading />;

	if (!product) {
		return (
			<NoResults
				title="El producto no existe"
				message={"Verificá que el nombre sea correcto."}
			/>
		);
	}

	const isOwner = user?.id === product.owner?.id;
	const productCharacteristics = product.characteristics || [];

	return (
		<div className="product-id-wrapper">
			<div className="breadcrumb">
				<Link to="/categories">Categorías</Link> {">"} <span>{product.category?.name || "Categoría"}</span>
			</div>

			<div className="product-main-card">
				<ProductGallery
					product = { product }
					selectedImage = { selectedImage }
					setSelectedImage = { setSelectedImage }
				/>

				<ProductSummary
					product = { product }
					user = { user }
					isFavorite = { isFavorite }
					setIsFavorite = { setIsFavorite }
					isOwner = { isOwner }
					setUser = { setUser }
				/>
			</div>

			{productCharacteristics.length > 0 && (
				<ProductCharacteristics
					productCharacteristics = { productCharacteristics }
				/>
			)}

			<div className="product-section card-box">
				<ProductDescription productDescription = { product.description } />
			</div>

			{relatedProducts.length > 0 && (
				<div className="product-section card-box">
					<h2>Productos relacionados</h2>
					<ProductGrid products={relatedProducts} user = { user } setUser={setUser} />
				</div>
			)}

			<ProductQuestions
				productId = { product.id }
				user = { user }
				isOwner = { isOwner }
				initialQuestions = { product.questions }
			/>
		</div>
	);
};

export default ProductId;