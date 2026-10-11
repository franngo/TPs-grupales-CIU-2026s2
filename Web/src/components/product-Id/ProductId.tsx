import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import type { Product, Usuario, SimpleProduct, UpdateCartBody } from "../../types/types";
import { getProductById, updateProductLike, getRelatedProducts } from "../../services/api/product.service";
import ProductGrid from "../product-grid/ProductGrid";
import Loading from "../loading/Loading";
import ProductQuestions from "./ProductQuestions";
import "./ProductId.css";
import { updateUserCart } from "../../services/api/cart.service";

interface ProductIdProps {
	user: Usuario | null;
}

const ProductId = ({ user }: ProductIdProps) => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();

	const [product, setProduct] = useState<Product | null>(null);
	const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [selectedImage, setSelectedImage] = useState<string>("");
	const [quantity, setQuantity] = useState<number>(1);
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

	const handleFavoriteClick = async () => {
		if (!user) {
			navigate("/login");
			return;
		}
		const previousState = isFavorite;
		setIsFavorite(!isFavorite);
		try {
			if (product) {
				await updateProductLike(product.id);
			}
		} catch (error) {
			setIsFavorite(previousState);
			toast.error("Error al actualizar favorito");
		}
	};

	const handleAddToCart = () => {
		if (!user) {
			navigate("/login");
			return;
		}

       
        try {
			// 1. Armamos tu objeto respetando estrictamente la interfaz CartItem
			const nuevoCarrito: UpdateCartBody = {
				productId: product.id,
				amount: quantity
			};

			// Si tienes que pasar este 'nuevoCarrito' a un Contexto (estado global) 
			// o alguna otra función del frontend, lo usas aquí.
            
			// 2. Ejecutamos el servicio adaptando los datos a lo que pide tu API (UpdateCartBody)
		   updateUserCart(
				nuevoCarrito
			);

			toast.success("Producto agregado al carrito");
		} catch (error) {
			console.error("Error al agregar al carrito", error);
	    };
    }

	if (isLoading) return <Loading />;
	if (!product) return <h2>Producto no encontrado</h2>;

	const isOwner = user?.id === product.owner?.id;
	
	// El backend aún no manda el stock en el DTO que me pasaste, así que asumo 1 temporalmente.
	const productStock = (product as any).stock ?? 1; 
	
	// Ahora usamos la propiedad tipada nativamente
	const productCharacteristics = product.characteristics || [];

	return (
		<div className="product-id-wrapper">
			<div className="breadcrumb">
				<Link to="/categories">Categorías</Link> {">"} <span>{product.category?.name || "Categoría"}</span>
			</div>

			<div className="product-main-card">
				<div className="product-gallery">
					<div className="thumbnail-list">
						{product.images?.map((img, index) => (
							<img
								key={index}
								src={img}
								alt={`Thumbnail ${index}`}
								className={`thumbnail ${selectedImage === img ? "active" : ""}`}
								onMouseEnter={() => setSelectedImage(img)}
								onClick={() => setSelectedImage(img)}
							/>
						))}
					</div>
					<div className="main-image-container">
						<img src={selectedImage || "https://placehold.co/400"} alt={product.title} className="main-image" />
					</div>
				</div>

				<div className="product-info-panel">
					<div className="info-header">
						<h1 className="product-title">{product.title}</h1>
						<button className={`favorite-btn ${isFavorite ? "active" : ""}`} onClick={handleFavoriteClick}>
							{isFavorite ? "★" : "☆"}
						</button>
					</div>
					
					<p className="product-seller">
						Por <Link to={`/users/${product.owner?.id}`} className="seller-link">{product.owner?.name}</Link>
					</p>

					<div className="product-price-section">
						<span className="price-amount">$ {product.price.toLocaleString("es-AR")}</span>
						<span className="installments">
							En 12 cuotas de $ {(product.price / 12).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
						</span>
					</div>

					<div className="shipping-info">
						Envío: $ {product.shipping?.price?.toLocaleString("es-AR") || "Gratis"}
					</div>

					<div className="stock-info">
						<p className="stock-title">Stock disponible</p>
						<p className="stock-amount">+{productStock} disponibles</p>
					</div>

					<div className="quantity-selector">
						<label>Cantidad:</label>
						<select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
							{[...Array(Math.min(productStock, 10))].map((_, i) => (
								<option key={i + 1} value={i + 1}>{i + 1} unidad{i > 0 && 'es'}</option>
							))}
						</select>
					</div>

					<button className="btn-primary" onClick={handleAddToCart}>
						Agregar al carrito
					</button>
					{isOwner && (
						<button className="btn-secondary mt-10" onClick={() => navigate(`/editProduct/${product.id}`)}>
							Editar publicación
						</button>
					)}
				</div>
			</div>

			{/* Renderizado de características directo y tipado */}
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
					<ProductGrid products={relatedProducts} user={user} />
				</div>
			)}

			<ProductQuestions 
				productId={product.id} 
				user={user} 
				isOwner={isOwner} 
				initialQuestions={product.questions} 
			/>
		</div>
	);
};

export default ProductId;