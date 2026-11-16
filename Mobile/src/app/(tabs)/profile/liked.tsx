import { View, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import type { Usuario, SimpleUser, SimpleProduct } from "../../../types/types.ts";
import { useAuth } from '../../../context/AuthContext';
import ProductGrid from '@/components/product/ProductGrid';
import { colors } from '../../../constants/colors';


export default function LikedProducts() {
  const { user } = useAuth();
  const [ isLoading, setIsLoading ] = useState(false);

  //ver si realmente me es necesario hacer peticiones, pues ya tengo al user actualizado (yo creo que no)
  const recuperarInfo = async () => {
    setIsLoading(true);
    try {
      //const response = await getUser();
      
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    recuperarInfo();
  }, []);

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