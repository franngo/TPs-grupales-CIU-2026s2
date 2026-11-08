import { AxiosError } from "axios";
import { ConnectionError } from "../errores/error";
import axiosInstance from "./axios";

export const getCategories = async () => {
	try {
		const response = await axiosInstance.get("/categories");
		return response.data;
	} catch (error) {
		if (error instanceof AxiosError) {
			if (["ERR_NETWORK", "ERR_BAD_REQUEST"].includes(error.code ?? "")) {
				throw new ConnectionError();
			}
		}
		throw error;
	}
}

export const getCategoriesById = (categoryId: string, pageId?: number) => {
	return axiosInstance.get(`/categories/${categoryId}`, {
		params: {
			page: pageId,
		},
	});
};
