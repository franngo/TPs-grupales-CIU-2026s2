import { object, string } from 'yup';
const commonImageRegex = /\.(jpg|jpeg|png|webp)(\?.*)?$/i;

export const validarSchemaLogin = object({
    email: string("El email debe ser un texto").trim().email('Debe ser un email valido').required('El email es obligatorio'),
    password: string("La contraseña debe ser un texto").min(8, "La contraseña debe tener minimo 8 caracteres").required('La contraseña es obligatoria'),
}).noUnknown(true).strict();

export const validarSchemaRegister = object({
    name: string("El nombre debe ser un texto").trim().required('Debe ser un nombre valido'),
    email: string("El email debe ser un texto").trim().email('Debe ser un email valido').required('El email es obligatorio'),
    password: string("La contraseña debe ser un texto").min(8, "La contraseña debe tener minimo 8 caracteres").required('La contraseña es obligatoria'),
    image: string("La imagen debe ser un texto")
    .trim()
    .url('Debe ser una url de imagen válida')
    .matches(commonImageRegex, 'La imagen debe tener una extensión válida (.jpg, .jpeg, .png, .webp)')
    .required('La imagen es obligatoria'),
}).noUnknown(true).strict();
