import { z } from "zod";

export const registerSchema = z.object({
    name: z
        .string({ required_error: "Debe ser un nombre valido" })
        .trim()
        .min(1, "Debe ser un nombre valido"),
    email: z
        .string({ required_error: "El email es obligatorio" })
        .trim()
        .min(1, "El email es obligatorio")
        .email("Debe ser un email valido"),
    password: z
        .string({ required_error: "La contraseña es obligatoria" })
        .min(8, "La contraseña debe tener minimo 8 caracteres"),
    image: z
        .string({ required_error: "Debe ser una url de imagen válida" })
        .trim()
        .min(1, "Debe ser una url de imagen válida")
        .url("Debe ser una url de imagen válida"),
}).strict();

export type RegisterFormValues = z.infer<typeof registerSchema>;
