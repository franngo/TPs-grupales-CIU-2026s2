import { object , string } from 'yup';

export const validarSchemaLogin = object({
    email: string().email('Debe ser un email valido').required('El email es obligatorio'),
    password: string().required('La constraseña es obligatoria')
}).noUnknown(true).strict();

export const registerBodySchema = object({
    name: string().required(),
    email: string().email().required(),
    password: string().required(),
    image: string().url().required()
}).noUnknown(true).strict();


