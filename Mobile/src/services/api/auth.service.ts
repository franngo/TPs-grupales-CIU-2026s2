import { AxiosError } from "axios";
import { ConnectionError } from "./error";
import axiosInstance from "./axios";
import { setToken } from "./storage";
import type { LoginBody, RegisterBody } from "../../types/types";

export const register = async (registerData: RegisterBody) => {
	try {
		const response = await axiosInstance.post("register", registerData);
		return {
			user: response.data,
            token: response.headers["authorization"],
		}
	} catch (error) {
		if (error instanceof AxiosError) {
			if (["ERR_NETWORK", "ERR_BAD_REQUEST"].includes(error.code ?? "")) {
				throw new ConnectionError();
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
			if (["ERR_NETWORK", "ERR_BAD_REQUEST"].includes(error.code ?? "")) {
				throw new ConnectionError();
			}
		}
		throw error;
	}
};