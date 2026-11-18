import { z } from 'zod';
import { EnvValidationResult } from '@/types/types';
import { envSchema } from '@/form/env.schema';




export const validateEnv = (): EnvValidationResult => {
  const parsed = envSchema.safeParse({
    EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
  });

  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message || 'No hay acceso al backend. Verificá tu archivo .env.';
    return {
      success: false,
      errorMessage: message,
    };
  }

  return {
    success: true,
    apiUrl: parsed.data.EXPO_PUBLIC_API_URL,
  };
};

// Helper directo para Axios: si falta la variable, detiene la ejecución con el error descriptivo
export const getApiUrl = (): string => {
  const result = validateEnv();
  if (!result.success || !result.apiUrl) {
    throw new Error(result.errorMessage);
  }
  return result.apiUrl;
};