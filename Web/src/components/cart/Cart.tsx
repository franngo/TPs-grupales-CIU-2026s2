import { useState, useEffect } from "react";
import { getUserCart } from "../../services/api/cart.service";
import type { CartResponse  } from "../../types/types"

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

    return (
        <div>
            <h1>Mi carrito</h1>
            {cart && (
                <div>
                    {cart.items.map((item) => (
                        <div key={item.product.id}> 
                            <h2>{item.product.title}</h2>
                            <p>Precio: {item.product.price}</p>
                            <p>Cantidad: {item.amount}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )


}

export default Cart;