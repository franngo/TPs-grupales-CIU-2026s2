import Axios from "axios";
import type { PurchaseBody } from "../../types/types";
import { getToken } from "../storage";

const url = "http://localhost:3000/purchase";

export const purchase = (data: PurchaseBody) => {
	return Axios.post(`${url}`, data, { headers: { Authorization: getToken() } });
};
