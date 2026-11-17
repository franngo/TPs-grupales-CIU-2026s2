import { View, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import { colors } from '../../../constants/colors';
import { getUserProducts } from '../../../services/api/user.service';
import type { SimpleProduct } from "../../../types/types.ts";
import ProductGrid from '@/components/product/ProductGrid';
import { useAuth } from '../../../context/AuthContext';
import { Redirect } from 'expo-router';

export default function MyProducts() {
  const { user, isAuthenticated } = useAuth();
  const [products, setProducts] = useState<SimpleProduct[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  if(!isAuthenticated) {
    return <Redirect href="/(tabs)/profile/login"/>
  }

  const loadMoreProducts = async (pageToFetch: number) => {
    if (loading || pageToFetch > totalPages) return;

    setLoading(true);
    try {
      const response = await getUserProducts(user.id, pageToFetch);
      //response es un PaginatedResponse<SimpleProduct> que trae { items, amountOfPages }
      
      setProducts(prev => [...prev, ...response.items]); //Acumulamos los productos de la nueva página
      setTotalPages(response.amountOfPages);
      setPage(pageToFetch);
    } catch (error) {
      console.error("Error al cargar más productos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMoreProducts(1); //Carga inicial de la primera página
  }, []);

  return (
    <View style={styles.container}>
      <ProductGrid products={products} onEndReached={() => loadMoreProducts(page + 1)} loadingMore={loading}/>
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