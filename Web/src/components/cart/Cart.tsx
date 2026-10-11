import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { CartResponse  } from "../../types/types"
import { getUserCart,
         updateUserCart,
         deleteProductUserCart
 } from "../../services/api/cart.service";


const Cart = () => {
    const [cart, setCart] = useState<CartResponse|null>(null); // es null al principio
    const navigate = useNavigate();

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
     navigate("/login")
     return;        
    }

    const priceTotal = cart.items.reduce(
        (total,item) =>
            total + item.product.price*item.amount,0
    )

    const shippingTotal = cart.items.reduce(
        (total, item) =>
            total + (item.product.shipping?.price ?? 0),0
    )

    const total = priceTotal + shippingTotal;

    return (
        <div>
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
                                    <p> ${item.product.price.toLocaleString()} </p>
                                </div>
                                <div>
                                    <span>Envioo</span>
                                    <span>${(item.product.shipping?.price ?? 0).toLocaleString()}</span>
                                </div>
                            </div>
                ))}
            </div>
            <div>
                <h3>Resumen de compra</h3>
                <div>
                    <span> Productos ({cart.items.length}) </span>
                    <span> ${priceTotal?.toLocaleString()} </span>
                </div>
                <div>
                    <span> Envios ({cart.items.length}) </span>
                    <span> ${shippingTotal?.toLocaleString()} </span>
                </div>
                <div>
                    <span>Total</span>
                    <span>${total.toLocaleString()}</span>
                </div>
                <button > {/* dar funcionalidad */}
                    Comprar
                </button>
            </div>
        </div>
    )
}

export default Cart;