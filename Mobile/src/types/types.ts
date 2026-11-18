export interface AuthContextType {
    token: string | null;
	user: Usuario | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    loginContext: (response: AuthResponse) => Promise<void>; 
    logoutContext: () => Promise<void>;
	refreshUser: () => Promise<void>;
}

export interface AuthResponse {
    user: Usuario;
    token: string;
}

export interface CartItem {
    product : Product ;
    amount : number;
}

export interface CartResponse {
    user : Usuario;
    items : CartItem[];
}

export interface Category {
	id: string;
	name: string;
}

export interface Characteristic {
	name: string;
	value: string;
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

export interface FormField {
	id: string;
	label: string;
	type: string;
	placeholder?: string;
	value: string;
	onChange: (value: string) => void;
	error?: string;
	required?: boolean;
}

export interface Item {
	product: SimpleProduct;
	amount: number;
}

export type LoginBody = {
	email: string;
	password: string;
};

export interface PaginatedResponse<T> {
	items: T[];
	amountOfPages: number;
}

export interface Payment {
	name: string;
	cardNumber: string;
}

export interface Product {
    id: string;
    title: string;
    description?: string;
    price: number;
    images?: string[];
    category?: Category;
    shipping?: Shipping;
    owner?: SimpleUser;
    questions?: Question[];
    characteristics?: Characteristic[]; 
	stock: number;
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

export interface PurchaseBody {
	cardNumber: string;
	name: string;
	cvv: string;
	expirationDate: string;
}

export interface PurchaseHistory {
	items: Item[];
	payment: Payment;
	date: string;
}

export interface Question {
	id: string;
	product: SimpleProduct;
	user: SimpleUser;
	text: string;
	response: string;
}

export interface RegisterBody {
    name: string;
    email: string;
    password: string;
    image: string;
}

export interface SaleHistory {
	product: SimpleProduct;
	amount: number;
	payment: Payment;
	date: string;
	user: SimpleUser;
}

export interface Shipping {
	price: number;
}

export interface SimpleProduct {
	id: string;
	title: string;
	description?: string;
	price: number;
	images?: string[];
	stock: number;
	characteristics?: Characteristic[];
	category?: Category;
	shipping?: Shipping;
	owner?: SimpleUser;
}

export interface SimpleUser {
	id: string;
	name: string;
	email: string;
	image?: string;
}

export interface UpdateCartBody {
	productId: string;
	amount: number;
}

export interface Usuario {
	id: string;
	name: string;
	email: string;
	image?: string;
	likedProducts: SimpleProduct[];
	products?: SimpleProduct[];
	purchaseHistory?: PurchaseHistory[]; 
	salesHistory?: SaleHistory[];
}

export interface ProductMobileProps {
  id: string | number;
  image: string;
  title: string;
  author: string;
  price: number;
}

export interface CartContextType {
    cartItems: CartItem[];
    loading: boolean;
    error: string | null;
    totalProducts: number;
    totalShipping: number;
    totalAmount: number;
    refreshCart: (silent?: boolean) => Promise<void>;
    updateItemAmount: (productId: string, newAmount: number) => Promise<void>;
    removeItem: (productId: string) => Promise<void>;
    clearCart: () => void;
}

export interface EnvValidationResult {
  success: boolean;
  apiUrl?: string;
  errorMessage?: string;
}