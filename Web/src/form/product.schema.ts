import { z } from "zod";

const commonImageRegex = /\.(jpg|jpeg|png|webp)(\?.*)?$/i;

export const imageSchema = z.string({
    required_error: "Debe ser una URL válida",
    invalid_type_error: "Debe ser una URL válida"
})
.url("Debe ser una URL válida")
.refine((url) => commonImageRegex.test(url), {
    message: "Debe ser una imagen válida (.jpg, .jpeg, .png, .webp)"
});


export const productSchema = z.object({
    title: z
        .string({ required_error: "El título es obligatorio" })
        .trim()
        .min(1, "El título es obligatorio"),

    description: z
        .string({ required_error: "La descripción es obligatoria" })
        .trim()
        .min(1, "La descripción es obligatoria"),

    price: z
        .number({ required_error: "El precio es obligatorio",
                  invalid_type_error: "El precio debe ser un número",
                })
        .positive("El precio debe ser mayor a 0"),

    images: z.array(imageSchema, { 
        required_error: "Las imágenes son obligatorias" 
    }).min(1, "Debe tener al menos una imagen"),

    stock: z
        .number({ required_error: "El stock es obligatorio",
                  invalid_type_error: "El stock debe ser un número",
                })
        .int("El stock debe ser un número entero")
        .min(1, "El stock debe ser mayor a 0"),

    characteristics: z.array(
        z.object({
            name: z.string({
                required_error: "El nombre de la característica es obligatorio"
            })
                .trim()
                .min(1, "El nombre de la característica es obligatorio"),

            value: z.string({
                required_error: "El valor de la característica es obligatorio"
            })
                .trim()
                .min(1, "El valor de la característica es obligatorio"),
        },
        { required_error: "Las características son obligatorias" })
    ).min(1, "Debe tener al menos una característica"),

    categoryId: z
        .string({ required_error: "La categoría es obligatoria" })
        .trim()
        .min(1, "La categoría es obligatoria"),

    shipping: z.object({
        price: z.number({
            required_error: "El precio de envío es obligatorio",
            invalid_type_error: "El precio de envío debe ser un número",
        })
            .min(0, "El precio de envío no puede ser negativo"),
    }, {
        required_error: "El envío es obligatorio"
    }),
}).strict();

export type ProductFormValues = z.infer<typeof productSchema>;

