import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProductLike } from "../../services/api/product.service.ts";
import type { Product, Usuario } from "../../types/types";
import "./ProductCard.css";
import { toast } from "react-toastify";
import { getUser } from "../../services/api/user.service.ts";

interface ProductCardProps {
	product: Product;
	user: Usuario | null;
	setUser: (user: Usuario | null) => void;
}

const ProductCard = ({ user, product, setUser }: ProductCardProps) => {
	const navigate = useNavigate();

	const [isFavorite, setIsFavorite] = useState(() => {
		if (!user || !user.likedProducts) return false;
		return user.likedProducts.some(
			(favProduct: Product) => favProduct.id === product.id,
		);
	});

	const [prevUserId, setPrevUserId] = useState(user?.id);

	if (user?.id !== prevUserId) {
		setPrevUserId(user?.id);
		const isFav =
			user?.likedProducts?.some(
				(favProduct: Product) => favProduct.id === product.id,
			) ?? false;
		setIsFavorite(isFav);
	}

	const handleFavoriteClick = async (e: React.MouseEvent) => {
		e.stopPropagation();

		if (!user) {
			navigate("/login");
			return;
		}

		const previousState = isFavorite;
		setIsFavorite(!isFavorite);

		try {
			await updateProductLike(product.id);
			const actualizado = await getUser();
			setUser(actualizado);
		} catch (error) {
			if (error.response) {
				const errorMessage = error.response.data.error;
				toast.error(errorMessage);
				return;
			}

			//default:
			toast.error("Error al actualiza el favorito.");
			setIsFavorite(previousState);
		}
	};

	const handleOwnerClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		if (product.owner?.id) {
			navigate(`/users/${product.owner.id}`);
		}
	};

	const handleCardClick = () => {
		navigate(`/product/${product.id}`);
	};

	return (
		<div
			className="product-card"
			onClick={handleCardClick}
		>
			<span
				className={`favorite-icon ${isFavorite ? "active" : ""}`}
				onClick={handleFavoriteClick}
			>
				{isFavorite ? "★" : "☆"}
			</span>

			<img
				src={product.images?.[0] || "https://placehold.co/150"}
				alt={product.title}
				className="product-image"
			/>

			<div className="product-details">
				<h3 className="product-title">{product.title}</h3>

				<p className="product-owner">
					Por{" "}
					<span onClick={handleOwnerClick} className="owner-link">
						{product.owner?.name}
					</span>
				</p>

				<p className="product-price">
					$ {product.price.toLocaleString("es-AR")}
				</p>
				<p className="product-installments">
					En 12 cuotas de ${" "}
					{(product.price / 12).toLocaleString("es-AR", {
						minimumFractionDigits: 2,
						maximumFractionDigits: 2,
					})}
				</p>
			</div>
		</div>
	);
};

export default ProductCard;
