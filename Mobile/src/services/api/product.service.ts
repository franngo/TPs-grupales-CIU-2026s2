import type { DraftProduct, ProductBody } from "../../types/types";
import axiosInstance from "./axios";

export const getProducts = async (page: number) => {
	const response = await axiosInstance.get(`/products`, { params: { page } });
	return response.data;
};

export const createProduct = (product: ProductBody) => {
	return axiosInstance.post(`/products`, product);
};

export const getProductById = (productId: string) => {
	return axiosInstance.get(`/products/${productId}`);
};

export const updateProduct = (productId: string, product: ProductBody) => {
	return axiosInstance.put(`/products/${productId}`, product);
};

export const editProduct = (productId: string, productData: DraftProduct) => {
	return axiosInstance.put(`/products/${productId}`, productData);
};

export const updateProductLike = (productId: string) => {
	return axiosInstance.put(`/products/${productId}/like`, {});
};

export const getRelatedProducts = (productId: string) => {
	return axiosInstance.get(`/products/${productId}/related`);
};

export const askQuestion = (productId: string, text: string) => {
	return axiosInstance.post(`/products/${productId}/question`, { text });
};

export const answerQuestion = (productId: string, questionId: string, text: string) => {
	return axiosInstance.put(`/products/${productId}/question/${questionId}`, { text });
};