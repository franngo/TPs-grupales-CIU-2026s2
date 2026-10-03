import Axios from 'axios';
import type { ProductBody } from '../typesData/types';

const url = 'http://localhost:3000/products';


/*
export const getProducts = (page: number) => {
    // const pageI = page ? page : 1;
    return Axios.get(`${url}`, { params: { page} });
};*/

export const getProducts = async (page: number) => {
    const response = await Axios.get(`${url}`, { params: { page } });
    return response.data; // <--- Retornamos únicamente la data
};

export const createProduct = (product: ProductBody ) => {
    return Axios.post(`${url}`, product,
        { headers: { Authorization: localStorage.getItem('token') } } /* de momento temporal */
    );
};

export const getProductById = (productId: string) =>  {
    return Axios.get(`${url}/${productId}`);
};

export const updateProduct = (productId: string, product: ProductBody) => {
    return Axios.put(`${url}/${productId}`, product, 
        { headers: { Authorization: localStorage.getItem('token') }} /* de momento temporal */
    );
};