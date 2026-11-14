import axios from "axios";
import { API_URL } from "./config";
import { getToken } from "./storage";

const axiosInstance = axios.create({ baseURL: API_URL });

axiosInstance.interceptors.request.use(
    async (config: any) => {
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

export default axiosInstance;