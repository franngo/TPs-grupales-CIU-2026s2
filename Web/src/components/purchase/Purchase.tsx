import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { purchase } from "../../services/api/purchase.service";
import type { PurchaseFormValues } from "../../form/purchase.schema";
import { purchaseSchema } from "../../form/purchase.schema";
import CartSummary from "../cart/CartSummary";
import type { CartResponse } from "../../types/types";
import { getUserCart } from "../../services/api/cart.service";

const Purchase = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

	const [cardNumber, setCardNumber] = useState("");
	const [name, setName] = useState("");
    const [cvv, setCvv] = useState("");
    const [expirationDate, setExpirationDate] = useState("");
	const [errors, setErrors] = useState<Partial<PurchaseFormValues>>({});

    const [cart, setCart] = useState<CartResponse | null>(null);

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

	const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();

	 	const result = purchaseSchema.safeParse({ cardNumber, name, cvv, expirationDate });

		if (!result.success) {
			const newErrors = result.error.issues.reduce(
				(acc, issue) => {
					const key = issue.path[0] as keyof PurchaseFormValues;

					acc[key] ??= issue.message;

					return acc;
				},
				{} as Partial<PurchaseFormValues>,
			);

			return setErrors(newErrors);
		}

		setErrors({});

		try {
			const response = await purchase(result.data);
			
			toast.success("La compra se ha realizado con éxito");

			navigate("/");

		} catch (error) {
            //necesaria porque puedo entrar directamente por la url a la pantalla de purchase teniendo el carrito vacío
            if("PurchaseException" === error.name) {
                toast.error("No se pudo realizar la compra porque el carrito esta vacío o alguno de los productos no tiene stock suficiente.");
                return;
            }

            //nunca se tendría que llegar a ver esta, ya que la pantalla requiere un usuario loggeado (y, por tanto, existente)
            if("UserException" === error.name) {
                toast.error("No existe el usuario.");
                return;
            }

            //default:
			console.error("Hubo un error al comprar:", error);
			toast.error("Hubo un error al comprar.");
		}
	};

    if (isLoading) return <p>Cargando usuarios...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!cart) return <div className="cart-loading">Error al cargar el carrito.</div>;

    const isEmpty = cart.items.length === 0;
    const priceTotal = cart.items.reduce((total, item) => total + item.product.price * item.amount, 0);
    const shippingTotal = cart.items.reduce((total, item) => total + (item.product.shipping?.price ?? 0), 0);
    const total = priceTotal + shippingTotal;

    return (
        <div>

            <div className="login-container">
                <h3>Elegí cómo pagar</h3>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label>Número de tarjeta</label>
                        <input
                            type="cardNumber"
                            placeholder="Escriba su número de tarjeta"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                        />
                        {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                    </div>

                    <div className="form-group">
                        <label>Nombre</label>
                        <input
                            type="name"
                            placeholder="Escriba su nombre"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label>CVV de la tarjeta</label>
                        <input
                            type="cvv"
                            placeholder="Escriba el CVV de su tarjeta"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                        />
                        {errors.cvv && <span className="error-text">{errors.cvv}</span>}
                    </div>

                    <div className="form-group">
                        <label>Fecha de expiración de la tarjeta</label>
                        <input
                            type="expirationDate"
                            placeholder="Escriba la fecha de expiración de su tarjeta"
                            value={expirationDate}
                            onChange={(e) => setExpirationDate(e.target.value)}
                        />
                        {errors.expirationDate && <span className="error-text">{errors.expirationDate}</span>}
                    </div>

                    <button type="submit" className="login-button">
                        Comprar
                    </button>
                </form>
            </div>

            <div className="cart-summary-col">
                        <CartSummary 
                            itemsCount={cart.items.length}
                            priceTotal={priceTotal}
                            shippingTotal={shippingTotal}
                            total={total}
                            isEmpty={isEmpty}
                            actionButton={null}
                        />
            </div>

        </div>
	);
};

export default Purchase;