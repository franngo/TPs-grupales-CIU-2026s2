import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
	ProductGrid,
	ProductGallery,
	Loading,
	ProductQuestions,
	ProductSummary
} from "../../components"
import type { Product, Usuario, SimpleProduct } from "../../types/types.ts";
import { getProductById, getRelatedProducts } from "../../services/api/product.service.ts";
import "./ProductId.css";

interface ProductIdProps {
	user: Usuario | null;
}

const ProductId = ({ user }: ProductIdProps) => {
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
				} catch (e) {
					console.error("No se pudieron cargar los relacionados", e);
				}

			} catch (error) {
				console.error("Error al cargar el producto", error);
				toast.error("No se pudo cargar la información del producto.");
			} finally {
				setIsLoading(false);
			}
		};

		fetchProductData();
	}, [id, user]);

	if (isLoading) return <Loading />;
	if (!product) return <h2>Producto no encontrado</h2>;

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
				/>
			</div>

			{productCharacteristics.length > 0 && (
				<div className="product-section card-box">
					<h2>Características del producto</h2>
					<div className="characteristics-grid">
						{productCharacteristics.map((char, index) => (
							<div className="char-item" key={index}>
								<span className="char-key">{char.name}:</span>
								<span className="char-value">{char.value}</span>
							</div>
						))}
					</div>
				</div>
			)}

			<div className="product-section card-box">
				<h2>Descripción</h2>
				<p className="description-text">{product.description}</p>
			</div>

			{relatedProducts.length > 0 && (
				<div className="product-section card-box">
					<h2>Productos relacionados</h2>
					<ProductGrid products={relatedProducts} user={ user } />
				</div>
			)}

			<ProductQuestions
				productId={ product.id }
				user={ user }
				isOwner={ isOwner }
				initialQuestions={ product.questions }
			/>
		</div>
	);
};

export default ProductId;