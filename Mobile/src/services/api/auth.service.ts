import { AxiosError } from "axios";
import { ConnectionError } from "./error";
import axiosInstance from "./axios";
import type { LoginBody, RegisterBody } from "../../types/types";

export const register = async (registerData: RegisterBody) => {
	try {
		const response = await axiosInstance.post("register", registerData);
		return {
			user: response.data,
			token: response.headers["authorization"],
		};
	} catch (error) {
		if (error instanceof AxiosError) {
			if (error.code === "ERR_NETWORK") {
				throw new ConnectionError();
			}
			const serverMessage = error.response?.data?.error || error.response?.data?.message;
			if (serverMessage) {
				throw new Error(serverMessage);
			}
		}
		throw error;
	}
};

export const login = async (loginData: LoginBody) => {
	try {
		const response = await axiosInstance.post("login", loginData);
		return {
			user: response.data,
			token: response.headers["authorization"],
		};
	} catch (error) {
		if (error instanceof AxiosError) {
			if (error.code === "ERR_NETWORK") {
				throw new ConnectionError();
			}
			
			const serverMessage = error.response?.data?.error || error.response?.data?.message;
			if (serverMessage) {
				throw new Error(serverMessage);
			}
		}
		throw error;
	}
};