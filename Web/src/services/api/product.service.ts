import Axios from 'axios';
import { getToken } from '../storage'
import { API_URL } from '../config';
import type { DraftProduct } from '../../types/types'
import type { ProductBody } from '../../types/types.ts'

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

export const createProduct = (product: ProductBody ) => {
    return Axios.post(`${url}`, product,
        { headers: { Authorization: getToken() } }
    );
};

export const updateProduct = (productId: string, product: ProductBody) => {
    return Axios.put(`${url}/${productId}`, product, 
        { headers: { Authorization: getToken() }}
    );
};


 export const getProducts = async (page: number) => {

    const response = await Axios.get(`${url}/products`, { params: { page } });
    console.log("response",response.data)
    return response.data; 
}; 
 




/*
export const getProducts = (page: number) => {
    // const pageI = page ? page : 1;
    return Axios.get(`${url}`, { params: { page} });
};*/