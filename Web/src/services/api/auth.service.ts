import { AxiosError } from "axios";
import { ConnectionError } from "../errores/error";
import { setToken } from "../storage";
import type { LoginData, RegisterData } from "../typesData/types";
import axiosInstance from "./axios";

export const register = async (registerData: RegisterData) => {
	try {
		const response = await axiosInstance.post("register", registerData);
		return response.data;
	} catch (error) {
		if (error instanceof AxiosError) {
			if (["ERR_NETWORK", "ERR_BAD_REQUEST"].includes(error.code ?? "")) {
				throw new ConnectionError();
			}
		}

		throw error;
	}
};

export const login = async (loginData: LoginData) => {
	try {
		const response = await axiosInstance.post("login", loginData);

		setToken(response.headers["authorization"]);

		return response.data;
	} catch (error) {
		if (error instanceof AxiosError) {
			if (["ERR_NETWORK", "ERR_BAD_REQUEST"].includes(error.code ?? "")) {
				throw new ConnectionError();
			}
		}

		throw error;
	}
};
