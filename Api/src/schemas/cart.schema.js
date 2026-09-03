import { string, object, number } from 'yup';

export const updateCartSchema = object({
	productId: string()
              .required("El ID del producto debe ser valido"),
    amount: number()
           .integer()
           .min(0)
           .required("El monto del producto debe ser valido")
}).noUnknown(true).strict();