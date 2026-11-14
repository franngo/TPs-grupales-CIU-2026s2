import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, GestureResponderEvent } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/colors';
import { updateProductLike } from '../../services/api/product.service';
import { useAuth } from '../../context/AuthContext';
import type { Product, SimpleProduct } from '../../types/types';

interface ProductCardProps {
  product: Product | SimpleProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const router = useRouter();
  const { isAuthenticated, user, refreshUser } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const isOwner = Boolean(isAuthenticated && user && product.owner && user.id === product.owner.id);

  useEffect(() => {
    if (user?.likedProducts) {
      setIsFavorite(user.likedProducts.some((fav) => fav.id === product.id));
    } else {
      setIsFavorite(false);
    }
  }, [user, product.id]);

  const handleFavoriteClick = async (e: GestureResponderEvent) => {
    e.stopPropagation();

    if (!isAuthenticated || !user) {
      router.push('/profile/login');
      return;
    }

    const previousState = isFavorite;
    setIsFavorite(!isFavorite);

    try {
      await updateProductLike(product.id);
      await refreshUser();
    } catch (error) {
      console.error('Error al actualizar favorito', error);
      setIsFavorite(previousState);
    }
  };

  const handleCardClick = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleCardClick} activeOpacity={0.9}>
      <TouchableOpacity style={styles.favoriteIcon} onPress={handleFavoriteClick}>
        <Text style={[styles.starText, isFavorite && styles.activeStar]}>
          {isFavorite ? '★' : '☆'}
        </Text>
      </TouchableOpacity>

      <Image
        source={{ uri: product.images?.[0] }}
        style={styles.productImage}
        resizeMode="contain"
      />

      <View style={styles.productDetails}>
        <Text style={styles.productTitle} numberOfLines={2}>
          {product.title}
        </Text>

        {product.owner && (
          <Text style={styles.productOwner}>Por {product.owner.name}</Text>
        )}

        <Text style={styles.productPrice}>
          $ {product.price.toLocaleString('es-AR')}
        </Text>

        <Text style={styles.productInstallments}>
          En 12 cuotas de ${' '}
          {(product.price / 12).toLocaleString('es-AR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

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
  favoriteIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: colors.onSurfaceContainer,
    borderRadius: 17.5,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  starText: {
    fontSize: 18,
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