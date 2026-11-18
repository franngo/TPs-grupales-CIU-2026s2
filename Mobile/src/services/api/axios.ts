import axios from "axios";
import { getToken } from "./storage";
import { validateEnv } from "../config/env";
import { setBackendUnavailable,isBackendUnavailable } from "../config/backendStatus";

const env = validateEnv();

const axiosInstance = axios.create({
  baseURL: env.apiUrl ?? '',
  timeout: 10000,
});


axiosInstance.interceptors.request.use(
    async (config: any) => {
        if (!env.success || !env.apiUrl) {
             return Promise.reject(new Error(env.errorMessage || 'No hay acceso al backend.'));
        }
        if (isBackendUnavailable()) {
      return Promise.reject(new Error('Se perdió la conexión con el servidor.'));
    }
        const token = await getToken();
        if (token) {
            config.headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
        }
        return config;
    },
    (error: any) => {
        return Promise.reject(error);
    },
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si no hubo respuesta HTTP del servidor (backend apagado, sin red o timeout)
    if (!error.response) {
      setBackendUnavailable(true);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;