import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useNavigation, useFocusEffect } from 'expo-router';
import type { Product } from '@/types/types';
import { getProducts } from '@/services/api/product.service';
import { styles } from '@/styles/pages-styles/home.style';
import ProductGrid from '../../components/product/ProductGrid';

const Home = () => {
    const navigation = useNavigation();
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false); //si se está cargando por primera vez el componente
    const [loadingMore, setLoadingMore] = useState(false); //si se están cargando más páginas
    const [currentPage, setCurrentPage] = useState(1);
    const [amountOfPages, setAmountOfPages] = useState(1);

    const cargarProductos = async (page: number) => {
        if (page === 1) {
            setIsLoading(true);
        } else {
            setLoadingMore(true);
        }

        try {
            const response = await getProducts(page);
            const dataRoot = response?.data || response;
            const nuevosProductos = dataRoot?.items || [];
            const totalPaginas = dataRoot?.amountOfPages || 1;

            setProducts(prev => [...prev, ...nuevosProductos]);
            setAmountOfPages(totalPaginas);
            setCurrentPage(page);
        } catch (error) {
            console.error("Error al cargar productos:", error);
        } finally {
            setIsLoading(false);
            setLoadingMore(false);
        }
    };

    //Se ejecuta cada vez que entras a la pestaña Home desde otra vista
    useFocusEffect(
        useCallback(() => {
            cargarProductos(1);
        }, [])
    );

    //Se ejecuta si ya estás en Home (ej. página 40) y volvés a tocar el tab "Inicio"
    useEffect(() => {
        const unsubscribe = (navigation as any).addListener('tabPress', () => {
            if (currentPage !== 1) {
                cargarProductos(1);
            }
        });

        return unsubscribe;
    }, [navigation, currentPage]);

    return (
        <View style={styles.container}>
            {isLoading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#3483FA" />
                </View>
            ) : (
                <ProductGrid
                    products={products}
                    onEndReached={() => cargarProductos(currentPage + 1)}
                    loadingMore={loadingMore}
                />
            )}
        </View>
    );
};

export default Home;