import { View, StyleSheet } from 'react-native';
import { useAuth } from '../../../context/AuthContext';
import ProductGrid from '@/components/product/ProductGrid';
import { colors } from '../../../constants/colors';
import { Redirect } from 'expo-router';

export default function LikedProducts() {
  const { user, isAuthenticated } = useAuth();

  if(!isAuthenticated) {
    return <Redirect href="/(tabs)/profile/login"/>
  }

  //Como el AuthContext tiene el usuario ACTUALIZADO (pues nos encargamos de que sea actualizado tras cada cambio en su estado), no es necesario que
  //se haga ninguna petición a la API para traer el usuario actual.

  return (
    <View style={styles.container}>
      <ProductGrid products={user?.likedProducts}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  gridContainer: { padding: 12 },
  row: { justifyContent: 'space-between' },
  card: { backgroundColor: colors.surfaceContainer, borderRadius: 8, width: '48%', marginBottom: 16, padding: 12 },
  productImage: { width: '100%', height: 120, marginBottom: 8 },
  title: { fontSize: 13, color: colors.onSurface, marginBottom: 4 },
  price: { fontSize: 18, fontWeight: '300', color: colors.onSurfaceContainer }
});