import { View, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { styles } from '@/styles/pages-styles/likedProducts.style';
import ProductGrid from '@/components/product/ProductGrid';

export default function LikedProducts() {
  const { user, isAuthenticated } = useAuth();

  if(!isAuthenticated) {
    return <Redirect href="/(tabs)/profile/login"/>
  }

  // Como el AuthContext tiene el usuario ACTUALIZADO (pues nos encargamos de que sea actualizado tras cada cambio en su estado),
  // no es necesario que se haga ninguna petición a la API para traer el usuario actual.

  return (
    <View style={styles.container}>
      <ProductGrid products={user?.likedProducts}/>
    </View>
  );
}