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

    if(!cart) {
        return <p>Cargando carrito</p>
    }

    return (
        <div>
            <h1>Productos</h1>
            {cart.items.map((item) => (
                        <div key={item.product.id}> 
                            <div> 
                                <img src={item.product.images?.[0]} alt={item.product.title} />
                            </div>
                            <div>
                                <h3>{item.product.title}</h3>
                                <p>Por: {item.product.owner?.name}</p>
                                <button onClick={() => deleteProduct(item.product.id)}>
                                    Eliminar
                                </button>
                            </div>
                            <div>
                                <button
                                    disabled={item.amount === 1}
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
                            </div>
                            <div>
                                <p>
                                    ${item.product.price}
                                </p>
                            </div>
                            <div>
                                <span>Envioo</span>
                                <span>${item.product.shipping?.price}</span>
                            </div>
                        </div>
            ))}
         </div>
    )
}

export default Cart;