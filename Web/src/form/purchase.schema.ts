import { z } from "zod";

export const purchaseSchema = z.object({
    cardNumber: z
        .string()
        //,
    name: z
        .string()
        .trim()
		.min(2, "El nombre debe tener al menos 2 caracteres"),
    cvv: z
        .string()
        //,
    expirationDate: z
        .string()
        //
});

export type PurchaseFormValues = z.infer<typeof purchaseSchema>;