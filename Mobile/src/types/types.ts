export interface AuthContextType {
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    loginContext: (newToken: string) => Promise<void>; 
    logoutContext: () => Promise<void>;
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

export interface RegisterBody {
    name: string;
    email: string;
    password: string;
    image: string;
};

export type LoginBody = {
	email: string;
	password: string;
};