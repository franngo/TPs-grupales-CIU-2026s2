import Axios from 'axios';
import { getToken } from '../storage';
import type { ProductBody } from '../../types/types.ts'

const url = 'http://localhost:3000/products';

export const getProducts = (page: number) => {
    // const pageI = page ? page : 1;
    return Axios.get(`${url}`, { params: { page} });
};
/*
 export const getProducts = async (page: number) => {
    const response = await Axios.get(`${url}`, { params: { page } });
    return response.data; 
}; 
 */

export const createProduct = (product: ProductBody ) => {
    return Axios.post(`${url}`, product,
        { headers: { Authorization: getToken() } }
    );
};

export const getProductById = (productId: string) =>  {
    return Axios.get(`${url}/${productId}`);
};

export const updateProduct = (productId: string, product: ProductBody) => {
    return Axios.put(`${url}/${productId}`, product, 
        { headers: { Authorization: getToken() }}
    );
};