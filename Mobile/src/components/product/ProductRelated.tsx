import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { styles } from '../../styles/components-styles/productDetails.style';
import { useAuth } from '../../context/AuthContext';
import { updateProductLike } from '../../services/api/product.service';
import ProductCard from './ProductCard';
import type { Product, SimpleProduct } from '../../types/types';

interface ProductRelatedProps {
    relatedProducts: (Product | SimpleProduct)[];
}

const ProductRelated = ({ relatedProducts }: ProductRelatedProps) => {
    const router = useRouter();
    const { isAuthenticated, user, isLoading: isAuthLoading, refreshUser, logoutContext } = useAuth();

    const [optimisticLikes, setOptimisticLikes] = useState<Record<string, boolean>>({});
    const optimisticLikesRef = useRef<Record<string, boolean>>({});
    optimisticLikesRef.current = optimisticLikes;

    const pendingLikesRef = useRef<Set<string>>(new Set());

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

                await logoutContext();
                router.push('/profile/login');
            } finally {
                pendingLikesRef.current.delete(productId);
            }
        },
        [isAuthLoading, isAuthenticated, user, likedIdsSet, refreshUser, logoutContext, router]
    );

    if (!relatedProducts || relatedProducts.length === 0) return null;

    return (
        <View style={styles.whiteCard}>
            <Text style={styles.sectionTitle}>Productos Relacionados</Text>
            <View style={styles.relatedGrid}>
                {relatedProducts.map((rp) => {
                    const isFavorite = optimisticLikes[rp.id] ?? likedIdsSet.has(rp.id);
                    return (
                        <ProductCard
                            key={rp.id}
                            product={rp}
                            isFavorite={isFavorite}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    );
                })}
            </View>
        </View>
    );
};

export default ProductRelated;