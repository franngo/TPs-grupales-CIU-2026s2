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

export interface PurchaseBody {
    cardNumber: string;
    name: string;
    cvv: string;
    expirationDate: string;
}

export interface RegisterBody {
    name : string,
    email : string,
    password : string,
    image : string
}