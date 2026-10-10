//cart

export interface Category {
	id: string;
	name: string;
}

export interface Characteristic {
	name: string;
	value: string;
}

//item

//payment

export interface Product {
	id: string;
	title: string;
	description?: string;
	price: number;
	images?: string[];
	category?: Category;
	shipping?: Shipping;
	owner?: SimpleUser;
	questions?: any[]; // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
}

//PurchaseHistory

//Question

export interface Shipping {
	price: number;
}

//SaleHistory

export interface Usuario {
	id: string;
	name: string;
	email: string;
	image?: string;
	likedProducts: Product[];
	products?: Product[];
	purchaseHistory?: any[]; // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
	salesHistory?: any[]; // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
}

export interface SimpleUser {
	id: string;
	name: string;
	email: string;
	image?: string;
}



export interface DraftProduct {
	title: string;
	description: string;
	price: number;
	images: string[];
	stock: number;
	characteristics: Characteristic[];
	categoryId: string;
	shipping: { price: number };
}

export interface ProductBody {
	title: string;
	description: string;
	price: number;
	images: string[];
	stock: number;
	characteristics: Characteristic[];
	categoryId: string;
	shipping: Shipping;
}

export interface PaginatedResponse<T> {
	items: T[];
	amountOfPages: number;
}





export interface PurchaseBody {
	cardNumber: string;
	name: string;
	cvv: string;
	expirationDate: string;
}
