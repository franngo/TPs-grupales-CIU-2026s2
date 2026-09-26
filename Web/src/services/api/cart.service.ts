import Axios from 'axios';
import { getToken } from '../storage';

const url = 'http://localhost:3000'

export interface UpdateCartBody {
    productId: string | number;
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

export const deleteProductUserCart = (productId : number) => {
    return Axios.delete(`${url}/cart/${productId}`, {
        headers: {
            Authorization: getToken()
        }
    })
};