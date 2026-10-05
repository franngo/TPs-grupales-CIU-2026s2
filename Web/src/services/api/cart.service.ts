import Axios from 'axios';
import { getToken } from '../storage';
import { API_URL } from '../config';

const url = API_URL;

export interface UpdateCartBody {
    productId: string;
    amount: number;
};

export const getUserCart = () => {
    return Axios.get(`${url}/cart`, {
        headers: {
            Authorization: getToken()
        }
    })
};

export const updateUserCart = (datos : UpdateCartBody) => {
    return Axios.put(`${url}/cart`, datos, {
        headers: {
            Authorization: getToken()
        }
    })
};

export const deleteProductUserCart = (productId : string) => {
    return Axios.delete(`${url}/cart/${productId}`, {
        headers: {
            Authorization: getToken()
        }
    })
};