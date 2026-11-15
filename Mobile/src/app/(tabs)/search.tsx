import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { isAxiosError } from 'axios';
import ProductGrid from '../../../src/components/product/ProductGrid';
import { colors } from '@/constants/colors';
import { searchProducts } from '@/services/api/search.service';
import type { PaginatedResponse, Product, SimpleProduct } from '@/types/types';

export default function SearchScreen() {
    const [query, setQuery] = useState<string>('');
    const [debouncedQuery, setDebouncedQuery] = useState<string>('');

    const [products, setProducts] = useState<(Product | SimpleProduct)[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [amountOfPages, setAmountOfPages] = useState<number>(1);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMore, setLoadingMore] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const isFetchingMoreRef = useRef<boolean>(false);
    const latestRequestIdRef = useRef<number>(0);

    useEffect(() => {
        const trimmed = query.trim();

        if (!trimmed) {
            latestRequestIdRef.current += 1;
            setDebouncedQuery('');
            setProducts([]);
            setErrorMessage(null);
            setIsLoading(false);
            setLoadingMore(false);
            isFetchingMoreRef.current = false;
            return;
        }

        const timer = setTimeout(() => {
            setDebouncedQuery(trimmed);
        }, 400);

        return () => clearTimeout(timer);
    }, [query]);

    const fetchSearchResults = useCallback(
        async (searchTerm: string, pageToLoad: number, isLoadMore = false) => {
            if (!searchTerm) return;

            const requestId = ++latestRequestIdRef.current;

            if (isLoadMore) {
                isFetchingMoreRef.current = true;
                setLoadingMore(true);
            } else {
                setIsLoading(true);
                setErrorMessage(null);
            }

            try {
                const response = await searchProducts(searchTerm, pageToLoad);

                if (requestId !== latestRequestIdRef.current) return;

                const paginatedData: PaginatedResponse<Product> = response.data;

                setProducts((prev) => {
                    if (!isLoadMore) return paginatedData.items;
                    const existingIds = new Set(prev.map((p) => p.id));
                    const uniqueNewItems = paginatedData.items.filter(
                        (item) => !existingIds.has(item.id)
                    );
                    return [...prev, ...uniqueNewItems];
                });
                setAmountOfPages(paginatedData.amountOfPages);
                setCurrentPage(pageToLoad);
            } catch (err) {
                if (requestId !== latestRequestIdRef.current) return;

                if (!isLoadMore) {
                    if (isAxiosError<{ error?: string }>(err) && err.response?.data?.error) {
                        setErrorMessage(err.response.data.error);
                    } else {
                        setErrorMessage('Error al buscar productos.');
                    }
                }
            } finally {
                if (requestId === latestRequestIdRef.current) {
                    setIsLoading(false);
                    setLoadingMore(false);
                    isFetchingMoreRef.current = false;
                }
            }
        },
        []
    );

    useEffect(() => {
        if (!debouncedQuery) return;

        setCurrentPage(1);
        setProducts([]);
        fetchSearchResults(debouncedQuery, 1, false);
    }, [debouncedQuery, fetchSearchResults]);

    const handleLoadMore = useCallback(() => {
        if (
            !debouncedQuery ||
            isLoading ||
            loadingMore ||
            isFetchingMoreRef.current ||
            currentPage >= amountOfPages
        ) {
            return;
        }
        fetchSearchResults(debouncedQuery, currentPage + 1, true);
    }, [debouncedQuery, isLoading, loadingMore, currentPage, amountOfPages, fetchSearchResults]);

    const handleClearSearch = useCallback(() => {
        latestRequestIdRef.current += 1;
        setQuery('');
        setDebouncedQuery('');
        setProducts([]);
        setErrorMessage(null);
        setIsLoading(false);
        setLoadingMore(false);
        isFetchingMoreRef.current = false;
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.searchHeader}>
                <View style={styles.inputWrapper}>
                    <Ionicons name="search-outline" size={20} color="#999999" />
                    <TextInput
                        style={styles.input}
                        placeholder="Buscar productos, marcas y más..."
                        placeholderTextColor="#999999"
                        value={query}
                        onChangeText={setQuery}
                        returnKeyType="search"
                        autoCapitalize="none"
                        autoCorrect={false}
                        onSubmitEditing={() => Keyboard.dismiss()}
                    />
                    {query.length > 0 && (
                        <TouchableOpacity onPress={handleClearSearch} hitSlop={8}>
                            <Ionicons name="close-circle" size={20} color="#999999" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {!debouncedQuery ? (
                <View style={styles.centerContainer}>
                    <Ionicons name="search-outline" size={48} color="#CCCCCC" />
                    <Text style={styles.initialTitle}>¿Qué estás buscando?</Text>
                    <Text style={styles.initialSubtitle}>
                        Escribí el nombre de un producto para ver las publicaciones disponibles.
                    </Text>
                </View>
            ) : isLoading ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            ) : errorMessage ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
            ) : (
                <ProductGrid
                    key={debouncedQuery}
                    products={products}
                    onEndReached={handleLoadMore}
                    loadingMore={loadingMore}
                    emptyMessage={`No encontramos resultados para "${debouncedQuery}".`}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EBEBEB',
    },
    searchHeader: {
        backgroundColor: '#FFE600',
        paddingHorizontal: 14,
        paddingBottom: 12,
        paddingTop: 4,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 14,
        height: 40,
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: colors.onSurface,
        paddingVertical: 0,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    initialTitle: {
        fontSize: 17,
        fontWeight: '500',
        color: colors.onSurface,
        marginTop: 12,
        marginBottom: 4,
    },
    initialSubtitle: {
        fontSize: 14,
        color: colors.surfaceContainerAlternative,
        textAlign: 'center',
    },
    errorText: {
        fontSize: 15,
        color: colors.surfaceContainerAlternative,
        textAlign: 'center',
    },
});