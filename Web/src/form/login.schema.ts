import { z } from "zod";

export const loginSchema = z.object({
	email: z
		.string()
		.min(1, "El email es requerido")
		.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Debe ser un formato de email válido"),
	password: z
		.string()
		.min(1, "La contraseña es requerida")
});

export type LoginFormValues = z.infer<typeof loginSchema>;
