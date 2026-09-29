export interface Usuario {
    id: string;
    nombre: string;
    email: string;
    likedProducts: Product[];
}

export interface Product {
    id: string;
    title: string;
    price: number;
    images?: string[];
    owner?: { name: string };
}