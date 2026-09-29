import Axios from 'axios';
import { getToken } from '../storage';

const url = 'http://localhost:3000';

export const getLoggedUser = () => {
    const token = getToken('auth-token-ml');

    return Axios.get(`${url}/users`, {
        headers: {
            Authorization: token
        }
    });
};