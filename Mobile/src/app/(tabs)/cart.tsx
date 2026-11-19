import { useState, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { getUserCart } from '@/services/api/cart.service';
import { useAuth } from '@/context/AuthContext';
import { styles } from '@/styles/pages-styles/cart.style';
import CartEmpty from '../../components/cart/CartEmpty';
import CartWithProducts from "../../components/cart/CartWithProducts";

const Cart = () => {
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState<string | null>(null);

  const { isAuthenticated, isLoading: authLoading, logoutContext } = useAuth();
  const router = useRouter();

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    try {
      const response = await getUserCart();
      
      const items = response?.data?.items || [];
      const sortedItems = items.sort((a: any, b: any) => 
        a.product.title.localeCompare(b.product.title)
      );
      
      setCartItems(sortedItems);
      setError(null);
    } catch (e: any) {
      console.error(e);
      if (e.response && e.response.status === 401) {
        logoutContext(); 
      } else {
        setError("No se pudo cargar el carrito.");
      }
    } finally {
      setLoading(false); 
    }
  }, [isAuthenticated, logoutContext]);

  useFocusEffect(
    useCallback(() => {
      if (isAuthenticated) {
        refreshCart();
      } else {
        setLoading(false);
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
    return (
        <View style={styles.center}>
            <Text style={styles.title}>Iniciá sesión para ver tu carrito.</Text>
            
            <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/profile/login')}>
                <Text style={styles.primaryBtnText}>Ingresar</Text>
            </TouchableOpacity>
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