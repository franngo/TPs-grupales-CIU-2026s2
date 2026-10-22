import { object, string, number, array } from "yup";

export const productSchema = object({
	title: string()
		.trim()
		.required("El título es obligatorio"),

	description: string()
		.trim()
		.required("La descripción es obligatoria"),

	price: number()
		.positive("El precio debe ser mayor a 0")
		.required("El precio es obligatorio"),

	images: array()
		.of(string().url().required("Deber ser una URL válida"))
		.min(1, "Debe tener al menos una imagen")
		.required("Las imágenes son obligatorias"),

	stock: number()
		.integer("El stock debe ser un número entero")
		.min(1, "El stock debe ser mayor a 0")
		.required("El stock es obligatorio"),

	characteristics: array()
		.of(
			object({
				name: string().trim().required("El nombre de la característica es obligatorio"),
				value: string().trim().required("El valor de la característica es obligatorio"),
			}),
		)
		.required("Las características son obligatorias"),

	categoryId: string()
		.trim()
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