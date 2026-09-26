import Axios from 'axios';

const url = 'http://localhost:3000'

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