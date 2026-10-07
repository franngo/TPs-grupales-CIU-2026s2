import Axios from 'axios';
import { API_URL } from '../config';

const url = API_URL;

export const getCategories = () => {
    return Axios.get(`${url}/categories`)
};

export const getCategoriesById = (categoryId: string, pageId?: number) => {
    return Axios.get(`${url}/categories/${categoryId}`, {
        params: {
            page: pageId
        }
    })
};