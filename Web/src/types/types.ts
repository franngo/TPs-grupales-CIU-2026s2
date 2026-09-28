export interface Usuario {
    id: number;
    nombre: string;
    email: string;
}

export interface Product {
    id: string;
    title: string;
    price: number;
    images?: string[];
    owner?: { name: string };
}