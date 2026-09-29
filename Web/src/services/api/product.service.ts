import Axios from 'axios';
import { getToken } from '../storage'

const url = 'http://localhost:3000'

export const editProduct = (productId : string) => {
    return Axios.get(`${url}/products/${productId}`);
};

export const updateProductLike = (productId : string) => {
    const token = getToken('auth-token-ml');

    return Axios.put(`${url}/products/${productId}/like`, {}, {
        headers: {
            Authorization: token
        }
    });
};