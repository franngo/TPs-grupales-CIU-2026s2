import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { isAxiosError } from 'axios';
import { colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';
import { updateProductLike } from '../../services/api/product.service';
import type { Product, SimpleProduct } from '../../types/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
    products: (Product | SimpleProduct)[];
    onEndReached?: () => void;
    loadingMore?: boolean;
    emptyMessage?: string;
    headerComponent?: React.ReactElement | null;
}

const ProductGrid = ({
                         products,
                         onEndReached,
                         loadingMore = false,
                         emptyMessage = 'No hay productos para mostrar.',
                         headerComponent,
                     }: ProductGridProps) => {
    const router = useRouter();
    const { isAuthenticated, user, isLoading: isAuthLoading, refreshUser, logoutContext } = useAuth();

    const [optimisticLikes, setOptimisticLikes] = useState<Record<string, boolean>>({});
    const optimisticLikesRef = useRef<Record<string, boolean>>({});
    optimisticLikesRef.current = optimisticLikes;

    const pendingLikesRef = useRef<Set<string>>(new Set());

    const keyExtractor = useCallback(
        (item: Product | SimpleProduct, index: number) => `${item.id}-${index}`,
        []
    );

    const likedIdsSet = useMemo(() => {
        const ids = new Set<string>();
        if (user?.likedProducts) {
            for (const fav of user.likedProducts) {
                ids.add(fav.id);
            }
        }
        return ids;
    }, [user?.likedProducts]);

    const handleToggleFavorite = useCallback(
        async (productId: string) => {
            if (isAuthLoading) return;

            if (!isAuthenticated || !user) {
                router.push('/profile/login');
                return;
            }

            if (pendingLikesRef.current.has(productId)) return;

            const currentlyLiked =
                optimisticLikesRef.current[productId] ?? likedIdsSet.has(productId);
            const nextLikedState = !currentlyLiked;

            pendingLikesRef.current.add(productId);
            setOptimisticLikes((prev) => ({ ...prev, [productId]: nextLikedState }));

            try {
                await updateProductLike(productId);
                await refreshUser();
                setOptimisticLikes((prev) => {
                    const copy = { ...prev };
                    delete copy[productId];
                    return copy;
                });
            } catch (error) {
                setOptimisticLikes((prev) => {
                    const copy = { ...prev };
                    delete copy[productId];
                    return copy;
                });

                if (isAxiosError(error) && error.response?.status === 401) {
                    await logoutContext();
                    router.push('/profile/login');
                }
            } finally {
                pendingLikesRef.current.delete(productId);
            }
        },
        [isAuthLoading, isAuthenticated, user, likedIdsSet, refreshUser, logoutContext, router]
    );

    const renderItem = useCallback(
        ({ item }: { item: Product | SimpleProduct }) => {
            const isFavorite = optimisticLikes[item.id] ?? likedIdsSet.has(item.id);
            return (
                <ProductCard
                    product={item}
                    isFavorite={isFavorite}
                    onToggleFavorite={handleToggleFavorite}
                />
            );
        },
        [optimisticLikes, likedIdsSet, handleToggleFavorite]
    );

    if (!products || products.length === 0) {
        return (
            <View style={styles.emptyWrapper}>
                {headerComponent ? <View style={styles.emptyHeader}>{headerComponent}</View> : null}
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>{emptyMessage}</Text>
                </View>
            </View>
        );
    }

    return (
        <FlatList
            data={products}
            keyExtractor={keyExtractor}
            numColumns={2}
            contentContainerStyle={styles.gridContainer}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={headerComponent}
            renderItem={renderItem}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
                loadingMore ? (
                    <ActivityIndicator size="small" color={colors.primary} style={{ margin: 20 }} />
                ) : undefined
            }
        />
    );
};

export default ProductGrid;

const styles = StyleSheet.create({
    gridContainer: {
        padding: 12,
    },
    row: {
        justifyContent: 'space-between',
    },
    emptyWrapper: {
        flex: 1,
    },
    emptyHeader: {
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 15,
        color: colors.surfaceContainerAlternative,
        textAlign: 'center',
    },
});