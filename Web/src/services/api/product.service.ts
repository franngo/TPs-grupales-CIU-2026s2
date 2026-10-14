import Axios from "axios";
import type { DraftProduct } from "../../types/types";
import type { ProductBody } from "../../types/types.ts";
import { API_URL } from "../config";
import { getToken } from "../storage";

const url = API_URL;

export const getProducts = async (page: number) => {
	const response = await Axios.get(`${url}/products`, { params: { page } });
	console.log("response", response.data);
	return response.data;
};


export const createProduct = (product: ProductBody) => {
	return Axios.post(`${url}/products`, product, {
		headers: { Authorization: getToken() },
	});
};




export const getProductById = (productId: string) => {
	return Axios.get(`${url}/products/${productId}`);
};

export const updateProduct = (productId: string, product: ProductBody) => {
	return Axios.put(`${url}/products/${productId}`, product, {
		headers: { Authorization: getToken() },
	});
};

export const editProduct = (productId: string, productData: DraftProduct) => {
	const token = getToken();

	return Axios.put(`${url}/products/${productId}`, productData, {
		headers: {
			Authorization: token,
		},
	});
};

export const updateProductLike = (productId: string) => {
	const token = getToken();

	return Axios.put(
		`${url}/products/${productId}/like`,
		{},
		{
			headers: {
				Authorization: token,
			},
		},
	);
};



export const getRelatedProducts = (productId: string) => {
	return Axios.get(`${url}/products/${productId}/related`);
};

export const askQuestion = (productId: string, text: string) => {
	const token = getToken();

	return Axios.post(
		`${url}/products/${productId}/question`,
		{ text },
		{
			headers: {
				Authorization: token,
			},
		}
	);
};

export const answerQuestion = (productId: string, questionId: string, text: string) => {
	const token = getToken();

	return Axios.put(
		`${url}/products/${productId}/question/${questionId}`,
		{ text },
		{
			headers: {
				Authorization: token,
			},
		}
	);
};