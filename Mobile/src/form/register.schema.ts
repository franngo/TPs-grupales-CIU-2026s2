import { z } from "zod";

const commonImageRegex = /\.(jpg|jpeg|png|webp)(\?.*)?$/i;

export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "El nombre es obligatorio"),

    email: z
        .string()
        .trim()
        .min(1, "El email es obligatorio")
        .pipe(z.email("Debe ser un email válido")),

    password: z
        .string()
        .min(1, "La contraseña es obligatoria")
        .min(8, "La contraseña debe tener mínimo 8 caracteres"),

    image: z
        .string("Debe ser una URL válida")
        .url("Debe ser una URL válida")
        .refine((url) => commonImageRegex.test(url), {
            message: "Debe ser una imagen válida (.jpg, .jpeg, .png, .webp)"
        }),
}).strict();

export type RegisterFormValues = z.infer<typeof registerSchema>;
