import { z } from "zod";
import { imageSchema } from "./product.schema.ts";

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
    image: imageSchema
}).strict();

export type RegisterFormValues = z.infer<typeof registerSchema>;
