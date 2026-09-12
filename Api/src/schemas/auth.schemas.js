import { object, string } from 'yup';

export const validarSchemaLogin = object({
    email: string().email('Debe ser un email valido').required('El email es obligatorio'),
    password: string().required('La contraseña es obligatoria'),
}).noUnknown(true).strict();

export const validarSchemaRegister = object({
    name: string().required('Debe ser un nombre valido'),
    email: string().email('Debe ser un email valido').required('El email es obligatorio'),
    password: string().required('La contraseña es obligatoria'),
    image: string().url().required('Debe ser una url de imagen válida')
}).noUnknown(true).strict();
