import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { isAxiosError } from 'axios';
import ProductGrid from '../../components/product/ProductGrid';
import { CATEGORY_ICONS } from '@/constants/categoryIcons';
import { colors } from '@/constants/colors';
import { getCategories, getCategoriesById } from '@/services/api/categories.service';
import type { Category, PaginatedResponse, Product } from '@/types/types';

export default function CategoriesByIdScreen() {
    const { id, name } = useLocalSearchParams<{ id: string; name?: string }>();

    const [categoryName, setCategoryName] = useState<string>(name ?? 'Categoría');
    const [products, setProducts] = useState<Product[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [amountOfPages, setAmountOfPages] = useState<number>(1);

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [loadingMore, setLoadingMore] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const isFetchingMoreRef = useRef<boolean>(false);

    const formattedName =
        categoryName !== 'Categoría'
            ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1)
            : 'Categoría';

    const iconSource = id ? CATEGORY_ICONS[id] : undefined;

    useEffect(() => {
        if (!id) return;

        if (name) {
            setCategoryName(name);
            return;
        }

        const fetchCategoryName = async () => {
            try {
                const categories: Category[] = await getCategories();
                const foundCategory = categories.find((cat) => cat.id === id);
                if (foundCategory) {
                    setCategoryName(foundCategory.name);
                }
            } catch (err) {
                if (isAxiosError<{ error?: string }>(err) && err.response?.data?.error) {
                    setErrorMessage(err.response.data.error);
                }
            }
        };

        fetchCategoryName();
    }, [id, name]);

    const fetchCategoryData = useCallback(
        async (pageToLoad: number, isLoadMore = false) => {
            if (!id) return;

            if (isLoadMore) {
                isFetchingMoreRef.current = true;
                setLoadingMore(true);
            } else {
                setIsLoading(true);
                setErrorMessage(null);
            }

            try {
                const response = await getCategoriesById(id, pageToLoad);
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
                if (!isLoadMore) {
                    if (isAxiosError<{ error?: string }>(err) && err.response?.data?.error) {
                        setErrorMessage(err.response.data.error);
                    } else {
                        setErrorMessage('Error al cargar categoría');
                    }
                }
            } finally {
                setIsLoading(false);
                setLoadingMore(false);
                isFetchingMoreRef.current = false;
            }
        },
        [id]
    );

    useEffect(() => {
        setProducts([]);
        setCurrentPage(1);
        fetchCategoryData(1, false);
    }, [fetchCategoryData]);

    const handleLoadMore = useCallback(() => {
        if (
            isLoading ||
            loadingMore ||
            isFetchingMoreRef.current ||
            currentPage >= amountOfPages
        ) {
            return;
        }
        fetchCategoryData(currentPage + 1, true);
    }, [isLoading, loadingMore, currentPage, amountOfPages, fetchCategoryData]);

    const CategoryBanner = useMemo(
        () => (
            <View style={styles.bannerCard}>
                {iconSource ? (
                    <Image
                        source={iconSource}
                        style={styles.bannerIcon}
                        resizeMode="contain"
                    />
                ) : null}
                <Text style={styles.bannerTitle}>{formattedName}</Text>
            </View>
        ),
        [iconSource, formattedName]
    );

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    title: formattedName,
                    headerStyle: { backgroundColor: '#FFE600' },
                    headerTintColor: '#333333',
                    headerTitleStyle: { fontWeight: '600' },
                    headerShadowVisible: false,
                }}
            />

            {isLoading ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            ) : errorMessage ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.errorTitle}>{errorMessage}</Text>
                </View>
            ) : (
                <ProductGrid
                    key={id}
                    products={products}
                    headerComponent={CategoryBanner}
                    onEndReached={handleLoadMore}
                    loadingMore={loadingMore}
                    emptyMessage="La categoría no existe o no tiene productos disponibles."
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
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    bannerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.surfaceContainer,
        borderRadius: 10,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 14,
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    bannerIcon: {
        width: 28,
        height: 28,
        tintColor: '#3483FA'
    },
    bannerTitle: {
        fontSize: 16,
        fontWeight: '400',
        color: colors.onSurface,
    },
    errorTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.onSurface,
        textAlign: 'center',
    },
});