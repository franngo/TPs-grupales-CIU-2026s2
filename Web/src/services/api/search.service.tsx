import Axios from 'axios';

const url = 'http://localhost:3000'

export const searchProducts = (q, page) => {
    return Axios.get(`${url}/search`, q, page);
}

{/*Fijarme si estoy pasando bien los query parameters*/}