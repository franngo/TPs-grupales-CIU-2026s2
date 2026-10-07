import Axios from 'axios';
import { getToken } from '../storage';
import type { PurchaseBody } from '../../types/types';

const url = 'http://localhost:3000/purchase';

export const purchase = (data: PurchaseBody) => {
    return Axios.post(`${url}`, data, 
        { headers: { Authorization: getToken()}}
    );
};
