import axiosInstance from "./axios";

export const searchProducts = (query: string, pageId: number) => {
	return axiosInstance.get(`/search`, {
		params: {
			q: query,
			page: pageId,
		},
	});
};