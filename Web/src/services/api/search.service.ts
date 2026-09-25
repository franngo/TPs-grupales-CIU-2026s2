import Axios from 'axios';

const url = 'http://localhost:3000'

export const searchProducts = (query : string, pageId : number) => {
    return Axios.get(`${url}/search`, {
            params: {
                q: query,
                page: pageId
            }
        })
}