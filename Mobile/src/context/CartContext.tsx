import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import type { CartItem, CartContextType } from '../types/types';
import { getUserCart, updateUserCart, deleteProductUserCart } from '../services/api/cart.service';
import { useAuth } from './AuthContext';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated, logoutContext } = useAuth();
    const router = useRouter();

    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refreshCart = useCallback(async (silent = false) => {
        if (!isAuthenticated) {
            setCartItems([]);
            setLoading(false);
            return;
        }

        if (!silent) setLoading(true);
        try {
            const response = await getUserCart();
            const items: CartItem[] = response?.data?.items || [];
            const sortedItems = [...items].sort((a, b) =>
                a.product.title.localeCompare(b.product.title)
            );
            setCartItems(sortedItems);
            setError(null);
        } catch (e: any) {
            console.error('Error al cargar el carrito:', e);
            if (e.response?.status === 401) {
                await logoutContext();
            } else {
                setError('No se pudo cargar el carrito.');
            }
        } finally {
            if (!silent) setLoading(false);
        }
    }, [isAuthenticated, logoutContext]);

    useEffect(() => {
        if (isAuthenticated) {
            refreshCart();
        } else {
            setCartItems([]);
            setError(null);
            setLoading(false);
        }
    }, [isAuthenticated, refreshCart]);

    const updateItemAmount = useCallback(async (productId: string, newAmount: number) => {
        if (!isAuthenticated) {
            router.push('/profile/login');
            return;
        }
        if (newAmount < 1) return;

        const previousItems = [...cartItems];

        setCartItems((prev) =>
            prev.map((item) =>
                String(item.product.id) === String(productId)
                    ? { ...item, amount: newAmount }
                    : item
            )
        );

        try {
            await updateUserCart({ productId, amount: newAmount });
        } catch (err: any) {
            setCartItems(previousItems);
            if (err.response?.status === 401) {
                await logoutContext();
                router.push('/profile/login');
                return;
            }
            const msg =
                err.response?.data?.error ||
                err.response?.data?.message ||
                'No se pudo actualizar la cantidad.';
            Alert.alert('Error', msg);
        }
    }, [isAuthenticated, cartItems, logoutContext, router]);

    const removeItem = useCallback(async (productId: string) => {
        if (!isAuthenticated) {
            router.push('/profile/login');
            return;
        }

        const previousItems = [...cartItems];

        setCartItems((prev) =>
            prev.filter((item) => String(item.product.id) !== String(productId))
        );

        try {
            await deleteProductUserCart(productId);
        } catch (err: any) {
            setCartItems(previousItems);
            if (err.response?.status === 401) {
                await logoutContext();
                router.push('/profile/login');
                return;
            }
            const msg =
                err.response?.data?.error ||
                err.response?.data?.message ||
                'No se pudo eliminar el producto.';
            Alert.alert('Error', msg);
        }
    }, [isAuthenticated, cartItems, logoutContext, router]);

    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    const { totalProducts, totalShipping, totalAmount } = useMemo(() => {
        const productsSum = cartItems.reduce(
            (total, item) => total + item.product.price * item.amount,
            0
        );
        const shippingSum = cartItems.reduce(
            (total, item) => total + (item.product.shipping?.price || 0),
            0
        );
        return {
            totalProducts: productsSum,
            totalShipping: shippingSum,
            totalAmount: productsSum + shippingSum,
        };
    }, [cartItems]);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                loading,
                error,
                totalProducts,
                totalShipping,
                totalAmount,
                refreshCart,
                updateItemAmount,
                removeItem,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }
    return context;
};