import type { UpdateCartBody } from "../../types/types";
import axiosInstance from "./axios";

export const getUserCart = () => {
	return axiosInstance.get('/cart');
};

export const updateUserCart = (datos: UpdateCartBody) => {
	return axiosInstance.put('/cart', datos);
};

export const deleteProductUserCart = (productId: string) => {
	return axiosInstance.delete(`/cart/${productId}`);
};