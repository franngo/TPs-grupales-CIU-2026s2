export type User = {
  id: string
  name: string
  email: string
  image: string
}

export type LoginData = {
  email: string
  password: string
}

export type RegisterData = {
  username: string
  email: string
  password: string
  image: string
}
export interface Usuario {
    id: string;
    name: string;
    email: string;
    image?: string;
    likedProducts: Product[];
    products?: Product[];
    purchaseHistory?: PurchaseTemp[]; // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
    salesHistory?: SalesHistoryTemp[];    // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
}

/*
  TEMPORALESSSS
*/
export interface PurchaseTemp {
  id:string
}
export interface SalesHistoryTemp{
  id:string
}

export interface QuestionsTemp {id: string}


export interface Product {
    id: string;
    title: string;
    description?: string;
    price: number;
    images?: string[];
    category?: {
        id: string;
        name: string;
    };
    shipping?: {
        price: number;
    };
    owner?: {
        id: string;
        name: string;
        email: string;
        image?: string;
    };
    questions?: QuestionsTemp[]; // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
}

export interface DraftProduct {
    title: string;
    description: string;
    price: number;
    images: string[];
    stock: number;
    characteristics: { name: string; value: string }[];
    categoryId: string;
    shipping: { price: number };
}

export interface PaginatedResponse<T> {
    items: T[];
    amountOfPages: number;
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

export interface Characteristic {
    name: string;
    value: string;
}

export interface Shipping {
    price: number;
}

