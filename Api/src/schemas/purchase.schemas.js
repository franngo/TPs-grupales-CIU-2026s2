import { object, string } from "yup";

export const purchaseBodySchema = object({
	cardNumber: string()
		.required("El número de tarjeta es obligatorio")
		.matches(/^\d+$/, "El número de tarjeta debe contener solo números"),

	name: string()
		.required("El nombre es obligatorio")
		.trim()
		.min(2, "El nombre debe tener al menos 2 caracteres"),

	cvv: string()
		.required("El CVV es obligatorio")
		.matches(/^\d{3,4}$/, "El CVV debe tener 3 o 4 dígitos"),

	expirationDate: string()
		.required("La fecha de vencimiento es obligatoria")
		.matches(/^\d{4}\/\d{2}$/, "La fecha debe tener el formato YYYY/MM"),
})
	.noUnknown(true)
	.strict();
