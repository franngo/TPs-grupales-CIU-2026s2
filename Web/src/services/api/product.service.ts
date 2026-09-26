import Axios from 'axios';

const url = 'http://localhost:3000'

export const editProduct = (productId : number) => {
    return Axios.get(`${url}/products/${productId}`);
};
