import { useCallback } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { useFocusEffect, Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { styles } from '@/styles/pages-styles/cart.style';
import CartEmpty from '../../components/cart/CartEmpty';
import CartWithProducts from '../../components/cart/CartWithProducts';

const Cart = () => {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { cartItems, loading, error, refreshCart } = useCart();

  useFocusEffect(
    useCallback(() => {
      if (isAuthenticated) {
        refreshCart();
      }
    }, [isAuthenticated, refreshCart])
  );

  if (authLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3483FA" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/profile/login" />;
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {cartItems.length === 0 ? (
        <CartEmpty />
      ) : (
        <CartWithProducts />
      )}
    </View>
  );
};

export default Cart;