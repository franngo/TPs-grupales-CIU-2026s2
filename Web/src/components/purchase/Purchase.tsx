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

    return <h1>Está en construcción la página de purchase</h1>
};

export default Purchase;