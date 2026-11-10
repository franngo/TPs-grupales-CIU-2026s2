import { useState, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { getUserCart } from '../../services/api/cart.service';
import { login } from '../../services/api/auth.service';
import  CartEmpty  from '../../components/cart/CartEmpty';
import  CartWithProducts  from "../../components/cart/CartWithProducts";
import { useFocusEffect } from 'expo-router';

const Cart =() => {
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState<string | null>(null);

  // useFocusEffect recarga el carrito cada vez que el usuario entra a esta pestaña
  useFocusEffect(
    useCallback(() => {
      refreshCart();
    }, [])
  );

  const refreshCart = async () => {
    setLoading(true);
    try {
      const dataUserTemp = { email: "emily.johnson@gmail.com", password: "emilyspass" };
      await login(dataUserTemp);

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