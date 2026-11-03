import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import type { Product, Usuario, UpdateCartBody } from "../../types/types.ts";
import { updateUserCart } from "../../services/api/cart.service.ts";
import { updateProductLike } from "../../services/api/product.service.ts";
import { BlueButton } from "../"
import { getUser } from "../../services/api/user.service.ts";

interface ProductSummaryProps {
    product: Product;
    user: Usuario | null;
    isFavorite: boolean;
    setIsFavorite: (isFavorite: boolean) => void;
    isOwner: boolean;
    setUser: (user: Usuario | null) => void;
}

const ProductSummary = ({ product, user, isFavorite, setIsFavorite, isOwner, setUser} : ProductSummaryProps) => {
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
                const usuarioActualizado = await getUser()
                setUser(usuarioActualizado);
            }
        } catch(error) {
            setIsFavorite(previousState);
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
            toast.error("Error al actualizar favorito");
        }
    };

    const handleAddToCart = () => {
        if (!user) {
            navigate("/login");
            return;
        }

        if(user.id === product.owner.id) {
            toast.error("No podés comprar tu propio producto.");
            return;
        }

        try {
            const nuevoCarrito: UpdateCartBody = {
                productId: product.id,
                amount: quantity
            };

            updateUserCart(nuevoCarrito);
            toast.success("Producto agregado al carrito");
        } catch (error) {
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
            toast.error("Error al agregar al carrito.");
        };
    }

    const productStock = product.stock ?? 1;

    let stockDisplay: string;

    if (productStock === 0) {
        stockDisplay = "Sin stock";
    } else if (productStock >= 100) {
        stockDisplay = "+100 disponibles";
    } else {
        stockDisplay = `${productStock} disponibles`;
    }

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
                <p className="stock-title">Stock Disponible:</p>
                <p className={`stock-amount ${productStock === 0 ? "out-of-stock" : ""}`}>
                    {stockDisplay}
                </p>
            </div>

            <div className="quantity-selector">
                <label>Cantidad:</label>
                <select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    disabled={productStock === 0}
                >
                    {productStock === 0 ? (
                        <option value={0}>0 unidades</option>
                    ) : (
                        [...Array(Math.min(productStock, 10))].map((_, i) => (
                            <option key={i + 1} value={i + 1}>{i + 1} unidad{i > 0 && 'es'}</option>
                        ))
                    )}
                </select>
            </div>

            <BlueButton
                variant="primary"
                size="medium"
                onClick={handleAddToCart}
                disabled={productStock === 0}
            >
                Agregar al carrito
            </BlueButton>

            {isOwner && (
                <BlueButton
                    variant="primary"
                    size="medium"
                    className="mt-10"
                    onClick={() => navigate(`/editProduct/${product.id}`)}
                >
                    Editar publicación
                </BlueButton>
            )}
        </div>
    );
}

export default ProductSummary;