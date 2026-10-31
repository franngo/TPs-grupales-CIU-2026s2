import { string, object, number } from 'yup';

export const updateCartSchema = object({
    productId: string("El producto ID debe ser un texto")
        .required("El producto ID es obligatorio"),
    amount: number("El monto debe ser un número")
        .integer()
        .min(0)
        .required("El monto es obligatorio")
}).noUnknown(true).strict();