import { View } from 'react-native';
import { useState, useEffect } from 'react';
import { Redirect } from 'expo-router';
import type { SimpleProduct } from "@/types/types";
import { getUserProducts } from '@/services/api/user.service';
import { useAuth } from '@/context/AuthContext';
import { styles } from '@/styles/pages-styles/myProducts.style';
import ProductGrid from '@/components/product/ProductGrid';

export default function MyProducts() {
    const { user, isAuthenticated } = useAuth();
    const [products, setProducts] = useState<SimpleProduct[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);

    const loadMoreProducts = async (pageToFetch: number) => {
        if (loading || pageToFetch > totalPages) return;

        setLoading(true);
        try {
            const response = await getUserProducts(user.id, pageToFetch);

            setProducts(prev => (pageToFetch === 1 ? response.items : [...prev, ...response.items]));
            setTotalPages(response.amountOfPages);
            setPage(pageToFetch);
        } catch (error) {
            console.error("Error al cargar más productos:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if(isAuthenticated) {
            loadMoreProducts(1);
        }
    }, [isAuthenticated]);

    if(!isAuthenticated) {
        return <Redirect href="/(tabs)/profile/login"/>
    }

    return (
        <View style={styles.container}>
            <ProductGrid products={products} onEndReached={() => loadMoreProducts(page + 1)} loadingMore={loading}/>
        </View>
    );
}