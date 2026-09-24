import Axios from 'axios';
import { getToken } from '../storage.js';

const url = 'http://localhost:3000'

export const getRelatedProducts = (productId) => {
    return Axios.get(`${url}/products/${productId}/related`);
}

export const updateLike = (productId) => {
    return Axios.put(`${url}/products/${productId}/like`, {
        headers: {
            Authorization: getToken()
        }
    });
}

export const addQuestion = (productId, text) => {
    return Axios.post(`${url}/products/${productId}/question`, {text}, {
        headers: {
            Authorization: getToken()
        }
    });
}

export const answerQuestion = (productId, questionId, text) => {
    return Axios.put(`${url}/products/${productId}/question/${questionId}`, {text}, {
        headers: {
            Authorization: getToken()
        }
    });
}