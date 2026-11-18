import axios from "axios";
import { API_URL } from "../config/config";
import { getToken } from "./storage";
import { getApiUrl } from "../config/env";

const axiosInstance = axios.create({ baseURL: getApiUrl()});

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