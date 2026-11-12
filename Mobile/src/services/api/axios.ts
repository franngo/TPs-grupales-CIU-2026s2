import axios from "axios";
import { getToken } from "./storage";

const axiosInstance = axios.create({ baseURL: 'http://192.168.1.37:3000' });

axiosInstance.interceptors.request.use(
	async (config:any) => {
			const token = await getToken();
			if (token) {
				config.headers.Authorization = token;
			}
			return config;
		},
		(error:any) => {
			return Promise.reject(error);
		},
);

export default axiosInstance;
