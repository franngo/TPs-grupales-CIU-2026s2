import { object, string, number, array } from "yup";

export const productSchema = object({
	title: string()
		.required("El título es obligatorio")
		.trim(),

	description: string()
		.required("La descripción es obligatoria")
		.trim(),

	price: number()
		.required("El precio es obligatorio")
		.positive("El precio debe ser mayor a 0"),

	images: array()
		.of(string())
		.min(1, "Debe tener al menos una imagen")
		.required("Las imágenes son obligatorias"),

	stock: number()
		.required("El stock es obligatorio")
		.integer("El stock debe ser un número entero")
		.min(0, "El stock no puede ser negativo"),

	characteristics: array()
		.of(
			object({
				name: string().required("El nombre de la característica es obligatorio"),
				value: string().required("El valor de la característica es obligatorio"),
			}),
		)
		.required("Las características son obligatorias"),

	categoryId: string()
		.required("La categoría es obligatoria"),

	shipping: object({
		price: number()
			.required("El precio de envío es obligatorio")
			.min(0, "El precio de envío no puede ser negativo"),
	}).required("El envío es obligatorio"),
}).noUnknown(true);

export const pageQuerySchema = object({
	page: number()
		.integer("La página debe ser un número entero")
		.min(1, "La página debe ser mayor o igual a 1")
		.optional(),
}).noUnknown(true);

export const addOrAnswerQuestionBodySchema = object({
    text: string().required('El texto es obligatorio')
}).noUnknown(true).strict();