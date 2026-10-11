
interface CartSummaryProps {
    itemsCount: number;
    priceTotal: number;
    shippingTotal: number;
    total: number;
    isEmpty?: boolean;
    actionButton?: any; // Permite inyectar un botón personalizado o dejarlo vacío
}

const CartSummary = ({ itemsCount, priceTotal, shippingTotal, total, isEmpty, actionButton }: CartSummaryProps) => {
    return (
        <div className="cart-card summary-card">
            <h3>Resumen de compra</h3>
            {isEmpty ? (
                <p className="summary-empty-text">
                    Aquí verás los importes de tu compra una vez que agregues productos.
                </p>
            ) : (
                <div className="summary-details">
                    <div className="summary-row">
                        <span>Productos ({itemsCount})</span>
                        <span>$ {priceTotal.toLocaleString("es-AR")}</span>
                    </div>
                    <div className="summary-row">
                        <span>Envíos ({itemsCount})</span>
                        <span>$ {shippingTotal.toLocaleString("es-AR")}</span>
                    </div>
                    <hr />
                    <div className="summary-row total-row">
                        <span>Total</span>
                        <span>$ {total.toLocaleString("es-AR")}</span>
                    </div>
                    
                    {/* Renderiza el botón solo si fue pasado como prop */}
                    {actionButton && <div className="summary-action">{actionButton}</div>}
                </div>
            )}
        </div>
    );
};

export default CartSummary;