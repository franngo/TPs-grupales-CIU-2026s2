import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type { PurchaseFormValues } from "../../form/purchase.schema.ts";
import type { CartResponse } from "../../types/types.ts";
import { CartSummary, BlueButton } from "../../components/";
import { purchaseSchema } from "../../form/purchase.schema.ts";
import { purchase } from "../../services/api/purchase.service.ts";
import { getUserCart } from "../../services/api/cart.service.ts";
import type {Usuario }from "../../types/types.ts";
import "./Purchase.css"
import { getUser } from "../../services/api/user.service.ts";


interface PurchaseProps {   
  
    setUser: (user: Usuario | null) => void;
}
const Purchase = ({setUser}:PurchaseProps ) => {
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
                //si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("Hubo un error al obtener el carrito.");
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
			await purchase(result.data);
            
			const userActualizado = await getUser();
            setUser(userActualizado);
			toast.success("La compra se ha realizado con éxito");

			navigate("/");

		} catch (error) {
            //si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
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
        <div className="purchase-page-container">

            <div className="purchase-form-card">
                <h3>Elegí cómo pagar</h3>

                <form onSubmit={handleSubmit} className="purchase-form">
                    <div className="purchase-form-group">
                        <label>Número de tarjeta</label>
                        <input
                            type="cardNumber"
                            placeholder="Escriba su número de tarjeta"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                        />
                        {errors.cardNumber && <span className="purchase-error-text">{errors.cardNumber}</span>}
                    </div>

                    <div className="purchase-form-group">
                        <label>Nombre</label>
                        <input
                            type="name"
                            placeholder="Escriba su nombre"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        {errors.name && <span className="purchase-error-text">{errors.name}</span>}
                    </div>

                    <div className="purchase-form-group">
                        <label>CVV de la tarjeta</label>
                        <input
                            type="cvv"
                            placeholder="Escriba el CVV de su tarjeta"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                        />
                        {errors.cvv && <span className="purchase-error-text">{errors.cvv}</span>}
                    </div>

                    <div className="purchase-form-group">
                        <label>Fecha de expiración de la tarjeta</label>
                        <input
                            type="expirationDate"
                            placeholder="Escriba la fecha de expiración de su tarjeta"
                            value={expirationDate}
                            onChange={(e) => setExpirationDate(e.target.value)}
                        />
                        {errors.expirationDate && <span className="purchase-error-text">{errors.expirationDate}</span>}
                    </div>

                    <BlueButton
                        variant="purchase"
                        type="submit"
                        size="full-width"
                    >
                        Comprar
                    </BlueButton>
                </form>
            </div>

            <div className="purchase-summary-col">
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