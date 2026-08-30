import { object , string, number } from 'yup';

export const searchProductsQueryParamsSchema = object({
    text: string().required('El texto es obligatorio'),
    pageNumber: 
         number()
        .typeError('pageNumber debe ser un número')
        .integer('pageNumber debe ser un número entero')
        .min(1, 'pageNumber debe ser mayor o igual a 1')
}).noUnknown(true);