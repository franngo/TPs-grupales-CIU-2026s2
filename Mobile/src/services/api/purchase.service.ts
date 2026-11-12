import type { PurchaseBody } from "../../types/types";
import { AxiosError } from "axios";
import { ConnectionError } from "./error";
import axiosInstance from "./axios";

export const purchase = async (data: PurchaseBody) => {
	try {
		const response = await axiosInstance.post("/purchase", data);
		return response.data;
	} catch (error) {
		if (error instanceof AxiosError) {
			if (["ERR_NETWORK"].includes(error.code ?? "")) {
				throw new ConnectionError();
			}
		}
		throw error;
	}
};