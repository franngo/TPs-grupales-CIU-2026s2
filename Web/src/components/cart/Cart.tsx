import { useState, useEffect } from "react";
import type { CartResponse  } from "../../types/types"
import { getUserCart,
         updateUserCart,
         deleteProductUserCart
 } from "../../services/api/cart.service";

const Cart = () => {
    const [cart, setCart] = useState<CartResponse |null>(null); // es null al principio

    useEffect(() => {
        const loadCart = async () => {
            try {
                const response = await getUserCart();
                setCart(response.data);
            } catch (error) {
                console.error('Error al obtener el carrito',error); 
            }
        };
        loadCart();
    }, []);

    const incrementarAmount = async (productId: string, amount:number) => {
        try {
            const response = await updateUserCart({
                productId: productId,
                amount: amount +1
            });
            setCart(response.data);
        } catch (error) {
            console.error("Error al aumentar la cantidad", error);
        }
    }

    const disminuirAmount = async(productId: string, amount:number) => {
        try {
            if (amount === 1) {
                const response = await deleteProductUserCart(productId);
                setCart(response.data);
                return; // lo elimina
            }
            const response = await updateUserCart({
                productId: productId,
                amount: amount -1
            });
            setCart(response.data);
        } catch (error) {
            console.error("Errorrrrr", error)
        }
    }

    const deleteProduct = async (productId: string) => {
        try {
            const response = await deleteProductUserCart(productId);
            setCart(response.data);
        } catch (error) {
            console.error("No se pudo elimianr el producto",error)
        }
    }

    return (
        <div>
            <h1>Mi carrito</h1>
            {cart && (
                <div>
                    {cart.items.map((item) => (
                        <div key={item.product.id}> 
                            <h2>{item.product.title}</h2>
                            <p>Precio: {item.product.price}</p>
                            <button
                                onClick={() => 
                                    disminuirAmount(
                                        item.product.id,
                                        item.amount
                                    )
                                }
                            >
                                -
                            </button>
                            <span>{item.amount}</span>
                            <button 
                                onClick={() => 
                                    incrementarAmount(
                                        item.product.id,
                                        item.amount
                                    )
                                }
                            >
                                +
                            </button>
                            <button 
                                onClick={() =>
                                    deleteProduct(
                                        item.product.id
                                    )
                                }
                            >
                                Eliminar
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Cart;