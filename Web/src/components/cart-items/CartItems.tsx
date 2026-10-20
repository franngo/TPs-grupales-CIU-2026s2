import type { CartResponse } from "../../types/types.ts";
import { BlueButton } from "../"

interface CartItemsProps {
    items: CartResponse["items"];
    onIncrement: (productId: string, amount: number) => void;
    onDecrement: (productId: string, amount: number) => void;
    onDelete: (productId: string) => void;
}

const CartItems = ({ items, onIncrement, onDecrement, onDelete }: CartItemsProps) => {
    return (
        <div className="cart-card">
            <h2 className="cart-title">Productos</h2>
            <div className="cart-items-container">
                {items.map((item) => (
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
                                <button className="btn-link" onClick={() => onDelete(item.product.id)}>
                                    Eliminar
                                </button>
                            </div>
                            <div className="item-controls">
                                <button disabled={item.amount === 1} onClick={() => onDecrement(item.product.id, item.amount)}>-</button>
                                <span>{item.amount}</span>
                                <button onClick={() => onIncrement(item.product.id, item.amount)}>+</button>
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
    );
};

export default CartItems;