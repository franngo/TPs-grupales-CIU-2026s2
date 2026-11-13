import { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { getUserCart } from '../../services/api/cart.service';
import { login } from '../../services/api/auth.service';
import  CartEmpty  from '../../components/cart/CartEmpty';
import  CartWithProducts  from "../../components/cart/CartWithProducts";
import { useFocusEffect, useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

const Cart =() => {
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState<string | null>(null);

  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/profile/login'); 
    }
  }, [isAuthenticated, authLoading]);
  // useFocusEffect recarga el carrito cada vez que presionamos el boton
 useFocusEffect(
    useCallback(() => {
      if (isAuthenticated) {
        refreshCart();
      }
    }, [isAuthenticated])
  );

  const refreshCart = async () => {
    setLoading(true);
    try {
      const response = await getUserCart();
      
      const sortedItems = response.data.items.sort((a: any, b: any) => 
        a.product.title.localeCompare(b.product.title)
      );
      
      setCartItems(sortedItems);
      setError(null);
    } catch (e) {
      console.error(e);
      setError("No se pudo cargar el carrito.");
    } finally {
      setLoading(false);
    }
  };
  if (authLoading || (!isAuthenticated && !authLoading)) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3483FA" />
      </View>
    );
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
        <CartWithProducts products={cartItems} refreshCart={refreshCart} />
      )}
    </View>
  );
}

export default Cart;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});