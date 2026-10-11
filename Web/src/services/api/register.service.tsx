import Axios from 'axios';
import type { RegisterBody } from '../../types/types'; 


const url = 'http://localhost:3000/register';

export const register = (data: RegisterBody) => {
    return Axios.post(`${url}`, data );
};
