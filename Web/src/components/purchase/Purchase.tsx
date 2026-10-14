import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { purchase } from "../../services/api/purchase.service";
import type { PurchaseFormValues } from "../../form/purchase.schema";
import { purchaseSchema } from "../../form/purchase.schema";

const Purchase = () => {
    const navigate = useNavigate();

	useEffect(() => {

	}, []);

	const [cardNumber, setCardNumber] = useState("");
	const [name, setName] = useState("");
    const [cvv, setCvv] = useState("");
    const [expirationDate, setExpirationDate] = useState("");
	const [errors, setErrors] = useState<Partial<PurchaseFormValues>>({});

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
			
			//

			navigate("/");

		} catch (error) {
            //ver esto
			console.error("Error al comprar:", error);
			toast.error("Los datos son inválidos.");
		}
	};

    return (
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
	);
};

export default Purchase;