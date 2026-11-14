import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { colors } from '../../../constants/colors';
import { getUserProducts } from '../../../services/api/user.service';
import type { Usuario, SimpleUser, SimpleProduct, PaginatedResponse } from "../../../types/types.ts";

export default function MyProducts() {
const router = useRouter();
  const [products, setProducts] = useState<SimpleProduct[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const userId = "u_1"; //HARDCODEADO HASTA QUE TENGAMOS EL USER MEDIANTE EL CONTEXTO O PROP DRILLING (Es el de Emily Johnson)

  const loadMoreProducts = async (pageToFetch: number) => {
    if (loading || pageToFetch > totalPages) return;

    setLoading(true);
    try {
      const response = await getUserProducts(userId, pageToFetch);
      // response es un PaginatedResponse<SimpleProduct> que trae { items, amountOfPages }
      
      setProducts(prev => [...prev, ...response.items]); // Acumulamos los productos de la nueva página
      setTotalPages(response.amountOfPages);
      setPage(pageToFetch);
    } catch (error) {
      console.error("Error al cargar más productos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMoreProducts(1); // Carga inicial de la primera página
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => router.push(`/product/${item.id}`)}
          >
            <Image 
              source={{ uri: item.images?.[0] || 'https://placehold.co/150' }} 
              style={styles.productImage} 
              resizeMode="contain"
            />
            <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>$ {item.price.toLocaleString('es-AR')}</Text>
          </TouchableOpacity>
        )}
        // ── AQUÍ SUCEDE LA MAGIA DEL SCROLL INFINITO ──
        onEndReached={() => loadMoreProducts(page + 1)}
        onEndReachedThreshold={0.5} 
        ListFooterComponent={loading ? <ActivityIndicator size="small" color={colors.primary} style={{ margin: 20 }} /> : null}
      />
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