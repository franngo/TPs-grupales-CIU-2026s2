import { z } from "zod";

export const purchaseSchema = z.object({
    cardNumber: z
        .string()
        .regex(/^\d+$/, "El número de tarjeta debe contener solo números"),
    name: z
        .string()
        .trim()
		.min(2, "El nombre debe tener al menos 2 caracteres"),
    cvv: z
        .string()
        .regex(/^\d{3,4}$/, "El CVV debe tener 3 o 4 dígitos"),
    expirationDate: z
        .string()
        .regex(/^\d{4}\/\d{2}$/, "La fecha debe tener el formato YYYY/MM")
}).strict();

export type PurchaseFormValues = z.infer<typeof purchaseSchema>;