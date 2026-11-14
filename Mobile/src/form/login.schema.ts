import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, "El email es obligatorio")
        .pipe(z.email("Debe ser un email válido")),

    password: z
        .string()
        .min(1, "La contraseña es obligatoria")
        .min(8, "La contraseña debe tener mínimo 8 caracteres"),
}).strict();

export type LoginFormValues = z.infer<typeof loginSchema>;
