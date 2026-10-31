import { object , string, number } from 'yup';

export const searchProductsQueryParamsSchema = object({
    q: string("La query debe ser un texto").required('La query es obligatoria'),
    page:
         number("La página debe ser un número")
        .typeError('La página debe ser un número')
        .integer('La página debe ser un número entero')
        .min(1, 'La página debe ser mayor o igual a 1')
}).noUnknown(true);