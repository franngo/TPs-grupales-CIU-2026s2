import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { CartResponse } from "../../types/types.ts";
import { getUserCart, updateUserCart, deleteProductUserCart } from "../../services/api/cart.service.ts";
import { CartItems, CartSummary, BlueButton } from "../../components/";
import "./Cart.css";
import { toast } from "react-toastify";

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
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("Error al obtener el carrito");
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
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
            toast.error("Error al aumentar la cantidad.");
        }
    };

    const disminuirAmount = async (productId: string, amount: number) => {
        if (amount <= 1) return;
        try {
            const response = await updateUserCart({ productId, amount: amount - 1 });
            setCart(response.data);
        } catch (error) {
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
            toast.error("Error al disminuir la cantidad.");
        }
    };

    const deleteProduct = async (productId: string) => {
        try {
            const response = await deleteProductUserCart(productId);
            setCart(response.data);
        } catch (error) {
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
            toast.error("No se pudo eliminar el producto.");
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
                <div className="cart-main-col">
                    {isEmpty ? (
                        <div className="cart-card empty-state">
                            <div className="empty-icon">
                                <img 
                                    src="/empty-cart.svg" 
                                    alt="Carrito vacío" 
                                    onError={(e) => (e.currentTarget.style.display = 'none')} 
                                />
                                <span className="fallback-icon">🛍️</span>
                            </div>
                            <h2>Empezá un carrito de compras!</h2>
                            <BlueButton
                                variant="primary"
                                size="small"
                                onClick={() => navigate("/")}
                            >
                                Descubrir productos
                            </BlueButton>
                        </div>
                    ) : (
                        <CartItems 
                            items={cart.items} 
                            onIncrement={incrementarAmount} 
                            onDecrement={disminuirAmount} 
                            onDelete={deleteProduct} 
                        />
                    )}
                </div>

                <div className="cart-summary-col">
                    <CartSummary 
                        itemsCount={cart.items.length}
                        priceTotal={priceTotal}
                        shippingTotal={shippingTotal}
                        total={total}
                        isEmpty={isEmpty}
                        actionButton={
                            <BlueButton
                                variant="primary"
                                size="full-width"
                                onClick={() => navigate("/purchase")}
                            >
                                Comprar
                            </BlueButton>
                        }
                    />
                </div>
            </div>
        </div>
    );
};

export default Cart;