import React, { memo, useMemo, useState } from 'react';
import { View, Text, Image, Pressable, GestureResponderEvent } from 'react-native';
import type { Product, SimpleProduct } from '@/types/types';
import { useRouter } from 'expo-router';
import { styles } from '@/styles/components-styles/productCard.style';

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