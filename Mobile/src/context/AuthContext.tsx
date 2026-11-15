import { createContext, useState, useEffect , useContext } from "react";
import type { AuthContextType, AuthResponse, Usuario }  from "../types/types";
import { getToken, setToken, removeUserToken }from "../services/api/storage";
import { getUser } from '../services/api/user.service';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider =  ({ children }) => {
    const [token, setTokenState] = useState<string | null>(null);
    const [user, setUser] = useState<Usuario | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadToken = async () => {
            try {
                const savedToken = await getToken();
                if (savedToken) {
                    setTokenState(savedToken);
                    const tokenUser = await getUser();
                    setUser(tokenUser);
                }
            } catch (error) {
                await removeUserToken();
                setTokenState(null);
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        }
        loadToken();
    }, []);

    const loginContext  = async (response: AuthResponse) => {
        await setToken(response.token);
        setTokenState(response.token);
        setUser(response.user);
    };

    const logoutContext = async () => {
        await removeUserToken();
        setTokenState(null);
        setUser(null);
    };

    const refreshUser = async () => {
        try {
            const updatedUser = await getUser();
            const userData = (updatedUser as any)?.data || updatedUser;
            setUser(userData);
        } catch (error) {
            console.error('Error al refrescar el usuario:', error);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                isAuthenticated: Boolean(token && user),
                isLoading,
                loginContext,
                logoutContext,
                refreshUser
            }}>
            {children}
        </AuthContext.Provider>
    )
} 

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }
    return context;
};