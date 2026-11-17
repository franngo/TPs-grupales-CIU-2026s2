import { z } from "zod";

export const purchaseSchema = z.object({
    cardNumber: z
        .string()
        .trim()
        .transform((val) => val.replace(/\s+/g, "")) // Elimina espacios si los hubiera
        .pipe(z.string().regex(/^\d{16}$/, "El número de tarjeta debe tener exactamente 16 dígitos")),

    name: z
        .string()
        .trim()
        .min(1, "El nombre es obligatorio")
        .min(2, "El nombre debe tener al menos 2 caracteres"),

    cvv: z
        .string()
        .trim()
        .min(1, "El CVV es obligatorio")
        .regex(/^\d{3,4}$/, "El CVV debe tener 3 o 4 dígitos"),

    expirationDate: z
        .string()
        .trim()
        .min(1, "La fecha de vencimiento es obligatoria")
        .regex(/^\d{4}\/(0[1-9]|1[0-2])$/, "El formato debe ser YYYY/MM y un mes válido"),
}).strict();

export type PurchaseFormValues = z.infer<typeof purchaseSchema>;

