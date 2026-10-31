import { object, string } from 'yup';

export const validarSchemaLogin = object({
    email: string().trim().email('Debe ser un email valido').required('El email es obligatorio'),
    password: string().min(8, "La contraseña debe tener minimo 8 caracteres").required('La contraseña es obligatoria'),
}).noUnknown(true).strict();

export const validarSchemaRegister = object({
    name: string().trim().required('Debe ser un nombre valido'),
    email: string().trim().email('Debe ser un email valido').required('El email es obligatorio'),
    password: string().min(8, "La contraseña debe tener minimo 8 caracteres").required('La contraseña es obligatoria'),
    image: string().trim().url('Debe ser una url de imagen válida').required('La imagen es obligatoria'),
}).noUnknown(true).strict();
