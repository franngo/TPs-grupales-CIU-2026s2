import Axios from 'axios';
import { getToken } from '../storage';
import { API_URL } from '../config';

const url = API_URL;

export const getLoggedUser = () => {
    const token = getToken();

    return Axios.get(`${url}/users`, {
        headers: {
            Authorization: token
        }
    });
};