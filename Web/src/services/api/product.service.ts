import Axios from 'axios';
import { getToken } from '../storage'
import { API_URL } from '../config';
import type { DraftProduct } from '../../types/types'

const url = API_URL;

export const getProductById = (productId: string) => {
    return Axios.get(`${url}/products/${productId}`);
};

export const editProduct = (productId: string, productData: DraftProduct) => {
    const token = getToken();

    return Axios.put(`${url}/products/${productId}`, productData, {
        headers: {
            Authorization: token
        }
    });
};

export const updateProductLike = (productId : string) => {
    const token = getToken();

    return Axios.put(`${url}/products/${productId}/like`, {}, {
        headers: {
            Authorization: token
        }
    });
};