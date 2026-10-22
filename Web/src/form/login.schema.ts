import { z } from "zod";

export const loginSchema = z.object({
	email: z
		.string({ required_error: "El email es obligatorio"	})
		.trim()
		.min(1, "El email es obligatorio")
		.email("Debe ser un email valido"),
	password: z
		.string({ required_error: "La contraseña es obligatoria" })
		.min(8, "La contraseña debe tener minimo 8 caracteres"),
}).strict();

export type LoginFormValues = z.infer<typeof loginSchema>;
