import React, { memo, useMemo, useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet, GestureResponderEvent } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/colors';
import type { Product, SimpleProduct } from '../../types/types';

interface ProductCardProps {
    product: Product | SimpleProduct;
    isFavorite: boolean;
    onToggleFavorite: (productId: string) => void;
}

const ProductCard = ({ product, isFavorite, onToggleFavorite }: ProductCardProps) => {
    const router = useRouter();
    const [failedUri, setFailedUri] = useState<string | null>(null);

    const { formattedPrice, formattedInstallment } = useMemo(() => {
        return {
            formattedPrice: product.price.toLocaleString('es-AR'),
            formattedInstallment: (product.price / 12).toLocaleString('es-AR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }),
        };
    }, [product.price]);

    const imageUri = product.images?.[0];
    const imageSource = useMemo(
        () => (imageUri ? { uri: imageUri } : undefined),
        [imageUri]
    );
    const hasImageError = Boolean(imageUri && failedUri === imageUri);

    const handleFavoritePress = (e: GestureResponderEvent) => {
        e.stopPropagation();
        onToggleFavorite(product.id);
    };

    const handleCardPress = () => {
        router.push(`/product/${product.id}`);
    };

    return (
        <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            onPress={handleCardPress}
        >
            <Pressable
                style={styles.favoriteIcon}
                onPress={handleFavoritePress}
                hitSlop={8}
            >
                <Text style={[styles.starText, isFavorite && styles.activeStar]}>
                    {isFavorite ? '★' : '☆'}
                </Text>
            </Pressable>

            {imageSource && !hasImageError ? (
                <Image
                    key={imageUri}
                    source={imageSource}
                    style={styles.productImage}
                    resizeMode="contain"
                    onError={() => setFailedUri(imageUri ?? null)}
                />
            ) : (
                <View style={[styles.productImage, styles.imagePlaceholder]}>
                    <Text style={styles.placeholderText}>Sin imagen</Text>
                </View>
            )}

            <View style={styles.productDetails}>
                <Text style={styles.productTitle} numberOfLines={2}>
                    {product.title}
                </Text>

                {product.owner && (
                    <Text style={styles.productOwner} numberOfLines={1}>
                        Por {product.owner.name}
                    </Text>
                )}

                <Text style={styles.productPrice}>$ {formattedPrice}</Text>

                <Text style={styles.productInstallments}>
                    En 12 cuotas de $ {formattedInstallment}
                </Text>
            </View>
        </Pressable>
    );
};

export default memo(ProductCard);

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surfaceContainer,
        borderRadius: 10,
        width: '48%',
        marginBottom: 16,
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
        overflow: 'hidden',
    },
    cardPressed: {
        opacity: 0.92,
    },
    favoriteIcon: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: colors.onSurfaceContainer,
        borderRadius: 17.5,
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    starText: {
        fontSize: 14,
        color: colors.onSurfaceContainer,
    },
    activeStar: {
        color: colors.info,
    },
    productImage: {
        width: '100%',
        height: 130,
        borderBottomWidth: 1,
        borderBottomColor: '#ebebeb',
        backgroundColor: '#fff',
    },
    imagePlaceholder: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 12,
        color: '#999999',
    },
    productDetails: {
        padding: 12,
    },
    productTitle: {
        fontSize: 13,
        color: colors.onSurface,
        marginBottom: 4,
        height: 36,
    },
    productOwner: {
        fontSize: 11,
        color: colors.surfaceContainerAlternative,
        marginBottom: 8,
    },
    productPrice: {
        fontSize: 18,
        fontWeight: '300',
        color: colors.onSurfaceContainer,
        marginBottom: 2,
    },
    productInstallments: {
        fontSize: 11,
        color: colors.success,
    },
});