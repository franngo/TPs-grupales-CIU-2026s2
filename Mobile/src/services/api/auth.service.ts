import { AxiosError } from "axios";
import { ConnectionError } from "../errores/error";
import type {LoginBody, RegisterBody} from "../../types/types";
import axiosInstance from "./axios";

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
