import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import type { Product, Usuario, UpdateCartBody } from "../../types/types.ts";
import { updateUserCart } from "../../services/api/cart.service.ts";
import { updateProductLike } from "../../services/api/product.service.ts";

interface ProductSummaryProps {
    product: Product;
    user: Usuario | null;
    isFavorite: boolean;
    setIsFavorite: (isFavorite: boolean) => void;
    isOwner: boolean;
}

const ProductSummary = ({ product, user, isFavorite, setIsFavorite, isOwner } : ProductSummaryProps) => {
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState<number>(1);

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
        } catch {
            setIsFavorite(previousState);
            toast.error("Error al actualizar favorito");
        }
    };

    const handleAddToCart = () => {
        if (!user) {
            navigate("/login");
            return;
        }

        if(user.id==product.owner.id) {
            toast.error("No podés comprar tu propio producto.");
            return;
        }

        try {
            const nuevoCarrito: UpdateCartBody = {
                productId: product.id,
                amount: quantity
            };

            console.log("Carrito", nuevoCarrito)

            updateUserCart(
                nuevoCarrito
            );

            toast.success("Producto agregado al carrito");
        } catch (error) {
            console.error("Error al agregar al carrito", error);
        };
    }

    const productStock = (product as Product).stock ?? 1;

    return (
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
    );
}

export default ProductSummary;