import { object, string } from 'yup';

export const envSchema = object({
    PORT: string()
        .matches(/^\d+$/, "PORT debe ser un número en formato string")
        .required("PORT es obligatorio"),
    JWT_SECRET: string()
        .min(8, "JWT_SECRET debe tener al menos 8 caracteres")
        .required("JWT_SECRET es obligatorio"),
    EXPIRATION_TOKEN: string()
        .required("EXPIRATION_TOKEN es obligatorio")
}).noUnknown(true, "El archivo .env contiene variables no autorizadas").strict();