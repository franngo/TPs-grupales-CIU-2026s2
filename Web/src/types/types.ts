export interface Usuario {
    id: string;
    name: string;
    email: string;
    image?: string;
    likedProducts: Product[];
    products?: Product[];
    purchaseHistory?: any[]; // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
    salesHistory?: any[];    // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
}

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
    questions?: any[]; // Cambiar "any" al tipo correspondiente quien use realmente estos campos.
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

export interface Characteristic {
    name: string;
    value: string;
}

export interface Shipping {
    price: number;
}

export interface PurchaseBody {
    cardNumber: string;
    name: string;
    cvv: string;
    expirationDate: string;
}

export interface RegisterBody {
    name : string;
    email : string;
    password : string;
    image : string;
}

export interface CartItem {
    product : Product;
    amount : number;
}

export interface CartResponse {
    user : Usuario;
    items : CartItem[];
}