import { z } from "zod";

export const envSchema = z.object({
  EXPO_PUBLIC_API_URL: z
    .string({
      error: "No hay acceso al backend: falta configurar EXPO_PUBLIC_API_URL en el archivo .env.",
    })
    .trim()
    .min(1, "No hay acceso al backend: EXPO_PUBLIC_API_URL es obligatoria en el archivo .env.")
    .pipe(
      z.url("No hay acceso al backend: EXPO_PUBLIC_API_URL debe ser una URL válida (ej: http://192.168.0.11:3000).")
    ),
}).strict();

export type EnvValues = z.infer<typeof envSchema>;