import type { PurchaseBody } from "../../types/types";
import { AxiosError } from "axios";
import { ConnectionError } from "../errores/error";
import axiosInstance from "./axios";

const url = "http://localhost:3000/purchase";

export const purchase = async (data: PurchaseBody) => {
	try {
		const response = await axiosInstance.post("/purchase", data);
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
