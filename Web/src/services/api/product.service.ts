import Axios from 'axios';
import { getToken } from '../storage'
import type { DraftProduct } from '../../types/types'

const url = 'http://localhost:3000'

export const getProductById = (productId: string) => {
    return Axios.get(`${url}/products/${productId}`);
};

export const editProduct = (productId: string, productData: DraftProduct) => {
    const token = getToken('auth-token-ml');

    return Axios.put(`${url}/products/${productId}`, productData, {
        headers: {
            Authorization: token
        }
    });
};

export const updateProductLike = (productId : string) => {
    const token = getToken('auth-token-ml');

    return Axios.put(`${url}/products/${productId}/like`, {}, {
        headers: {
            Authorization: token
        }
    });
};