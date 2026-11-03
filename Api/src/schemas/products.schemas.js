import { object, string, number, array } from "yup";

const commonImageRegex = /\.(jpg|jpeg|png|webp)(\?.*)?$/i;

export const productSchema = object({
	title: string("El título debe ser un texto")
		.trim()
		.required("El título es obligatorio"),

	description: string("La descripción debe ser un texto")
		.trim()
		.required("La descripción es obligatoria"),

	price: number("Debe ser un número")
		.positive("El precio debe ser mayor a 0")
		.required("El precio es obligatorio"),

	images: array()
        .of(
            string("La imagen debe ser un texto en formato URL")
                .url("La imagen debe ser una URL válida")
                .matches(commonImageRegex, "La imagen debe tener una extensión válida (.jpg, .jpeg, .png, .webp)")
                .required("La imagen es obligatoria")
        )
        .min(1, "Debe tener al menos una imagen")
        .required("Las imágenes son obligatorias"),
	stock: number("El stock debe ser un número")
		.integer("El stock debe ser un número entero")
		.min(1, "El stock debe ser mayor a 0")
		.required("El stock es obligatorio"),

	characteristics: array()
		.of(
			object({
				name: string("El nombre de la característica debe ser un texto").trim().required("El nombre de la característica es obligatorio"),
				value: string("El valor de la característica debe ser un texto").trim().required("El valor de la característica es obligatorio"),
			}),
		)
		.min(1, "Debe tener al menos una característica")
		.required("Las características son obligatorias"),

	categoryId: string("El ID de la categoría debe ser un texto")
		.trim()
		.required("La categoría es obligatoria"),

	shipping: object({
		price: number("El precio de envío debe ser un número")
			.required("El precio de envío es obligatorio")
			.min(0, "El precio de envío no puede ser negativo"),
	}).required("El envío es obligatorio"),
}).noUnknown(true);

export const pageQuerySchema = object({
	page: number("La página debe ser un número")
		.integer("La página debe ser un número entero")
		.min(1, "La página debe ser mayor o igual a 1")
		.optional(),
}).noUnknown(true);

export const addOrAnswerQuestionBodySchema = object({
    text: string("El texto debe ser un texto").required('El texto es obligatorio')
}).noUnknown(true).strict();