import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { CartResponse } from "../../types/types";
import {
    getUserCart,
    updateUserCart,
    deleteProductUserCart,
} from "../../services/api/cart.service";
import "./Cart.css";

const Cart = () => {
    const [cart, setCart] = useState<CartResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadCart = async () => {
            try {
                const response = await getUserCart();
                setCart(response.data);
            } catch (error) {
                console.error("Error al obtener el carrito", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadCart();
    }, []);

    const incrementarAmount = async (productId: string, amount: number) => {
        try {
            const response = await updateUserCart({ productId, amount: amount + 1 });
            setCart(response.data);
        } catch (error) {
            console.error("Error al aumentar la cantidad", error);
        }
    };

    const disminuirAmount = async (productId: string, amount: number) => {
        if (amount <= 1) return;
        try {
            const response = await updateUserCart({ productId, amount: amount - 1 });
            setCart(response.data);
        } catch (error) {
            console.error("Error al disminuir la cantidad", error);
        }
    };

    const deleteProduct = async (productId: string) => {
        try {
            const response = await deleteProductUserCart(productId);
            setCart(response.data);
        } catch (error) {
            console.error("No se pudo eliminar el producto", error);
        }
    };

    if (isLoading) return <div className="cart-loading">Cargando carrito...</div>;
    if (!cart) return <div className="cart-loading">Error al cargar el carrito.</div>;

    const isEmpty = cart.items.length === 0;
    const priceTotal = cart.items.reduce((total, item) => total + item.product.price * item.amount, 0);
    const shippingTotal = cart.items.reduce((total, item) => total + (item.product.shipping?.price ?? 0), 0);
    const total = priceTotal + shippingTotal;

    return (
        <div className="cart-page-container">
            <div className="cart-layout">
                {/* Columna Principal */}
                <div className="cart-main-col">
                    {isEmpty ? (
                        <div className="cart-card empty-state">
                            <div className="empty-icon">
                                <img src="/empty-cart.svg" alt="Carrito vacío" onError={(e) => (e.currentTarget.style.display = 'none')} />
                                <span className="fallback-icon">🛍️</span>
                            </div>
                            <h2>Empezá un carrito de compras!</h2>
                            <button className="btn-primary" onClick={() => navigate("/")}>
                                Descubrir productos
                            </button>
                        </div>
                    ) : (
                        <div className="cart-card">
                            <h2 className="cart-title">Productos</h2>
                            <div className="cart-items-container">
                                {cart.items.map((item) => (
                                    <div className="cart-item" key={item.product.id}>
                                        <div className="item-main-row">
                                            <img
                                                className="item-image"
                                                src={item.product.images?.[0] || "/placeholder.png"}
                                                alt={item.product.title}
                                            />
                                            <div className="item-details">
                                                <h3>{item.product.title}</h3>
                                                <p className="item-seller">Por {item.product.owner?.name}</p>
                                                <button className="btn-link" onClick={() => deleteProduct(item.product.id)}>
                                                    Eliminar
                                                </button>
                                            </div>
                                            <div className="item-controls">
                                                <button disabled={item.amount === 1} onClick={() => disminuirAmount(item.product.id, item.amount)}>-</button>
                                                <span>{item.amount}</span>
                                                <button onClick={() => incrementarAmount(item.product.id, item.amount)}>+</button>
                                            </div>
                                            <div className="item-price">
                                                <p>$ {item.product.price.toLocaleString("es-AR")}</p>
                                            </div>
                                        </div>
                                        <div className="item-shipping-row">
                                            <span>Envío</span>
                                            <span>$ {(item.product.shipping?.price ?? 0).toLocaleString("es-AR")}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Columna de Resumen */}
                <div className="cart-summary-col">
                    <div className="cart-card summary-card">
                        <h3>Resumen de compra</h3>
                        {isEmpty ? (
                            <p className="summary-empty-text">
                                Aquí verás los importes de tu compra una vez que agregues productos.
                            </p>
                        ) : (
                            <div className="summary-details">
                                <div className="summary-row">
                                    <span>Productos ({cart.items.length})</span>
                                    <span>$ {priceTotal.toLocaleString("es-AR")}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Envíos ({cart.items.length})</span>
                                    <span>$ {shippingTotal.toLocaleString("es-AR")}</span>
                                </div>
                                <hr />
                                <div className="summary-row total-row">
                                    <span>Total</span>
                                    <span>$ {total.toLocaleString("es-AR")}</span>
                                </div>
                                <button className="btn-primary full-width">Comprar</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;