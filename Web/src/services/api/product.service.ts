import Axios from 'axios';
// import { getToken } from '../storage';

const url = 'http://localhost:3000'

export const editProduct = (productId : number) => {
    return Axios.get(`${url}/products/${productId}`);
};
