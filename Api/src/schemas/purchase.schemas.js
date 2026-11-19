import { object, string } from "yup";

export const purchaseBodySchema = object({
	cardNumber: string("El número de tarjeta debe ser un texto")
		.required("El número de tarjeta es obligatorio")
        .matches(/^\d{16}$/, "El número de tarjeta debe tener exactamente 16 dígitos"),

	name: string("El nombre debe ser un texto")
		.required("El nombre es obligatorio")
		.trim()
		.min(2, "El nombre debe tener al menos 2 caracteres"),

	cvv: string("El CVV debe ser un texto")
        .required("El CVV es obligatorio")
        .matches(/^\d{3,4}$/, "El CVV debe tener 3 o 4 dígitos"),

	expirationDate: string("La fecha de vencimiento debe ser un texto")
		.required("La fecha de vencimiento es obligatoria")
		.matches(/^\d{4}\/(0[1-9]|1[0-2])$/, "El formato debe ser YYYY/MM y un mes válido")
		.test(
			"is-future-or-current-month",
			"La fecha de vencimiento debe ser igual o posterior al mes y año actual",
			(value) => {
				if (!value) return false;

				const [yearStr, monthStr] = value.split("/");
				const year = Number(yearStr);
				const month = Number(monthStr); //que van del 1 a 12, porque ya lo comprobamos antes

				const now = new Date();
				const currentYear = now.getFullYear();
				const currentMonth = now.getMonth() + 1;

				if (year < currentYear) return false;
				if (year === currentYear && month < currentMonth) return false;
				return true;
			}
		),
}).noUnknown(true).strict();
