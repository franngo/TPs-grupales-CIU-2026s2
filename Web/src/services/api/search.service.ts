import Axios from 'axios';
import { API_URL } from '../config';

const url = API_URL;

export const searchProducts = (query : string, pageId : number) => {
    return Axios.get(`${url}/search`, {
        params: {
            q: query,
            page: pageId
        }
    })
};