import { z } from "zod";

export const newProductSchema = z.object({
    title: z.string()
        .trim()
        .min(1, "El título es obligatorio"),

    description: z.string()
        .trim()
        .min(1, "La descripción es obligatoria"),

    price: z.number({ invalid_type_error: "El precio debe ser un número" })
        .positive("El precio debe ser mayor a 0"),

    images: z.array(z.string())
        .min(1, "Debe tener al menos una imagen"),

    stock: z.number({ invalid_type_error: "El stock debe ser un número" })
        .int("El stock debe ser un número entero")
        .min(1, "El stock debe ser mayor a 0"),

    characteristics: z.array(
        z.object({
            name: z.string().min(1, "El nombre de la característica es obligatorio"),
            value: z.string().min(1, "El valor de la característica es obligatorio"),
        })
    ).min(1, "Las características son obligatorias"),

    categoryId: z.string()
        .min(1, "La categoría es obligatoria"),

    shipping: z.object({
        price: z.number({ invalid_type_error: "El precio de envío debe ser un número" })
            .min(0, "El precio de envío no puede ser negativo"),
    }),
});