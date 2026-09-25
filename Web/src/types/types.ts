export interface Usuario {
    id: number;
    nombre: string;
    email: string;
}

// Revisar

export interface CategoriaProducto {
    id: string;
    title: string;
    price: number;
    owner: { name: string };
    images: string[];
    installments?: { count: number; amount: number };
}

export interface PaginaCategoriaDTO {
    categoryName: string;
    amountOfElements: number;
    amountOfPages: number;
    products: CategoriaProducto[];
}