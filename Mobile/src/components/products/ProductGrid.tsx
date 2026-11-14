import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../../constants/colors';
import type { Usuario, Product, SimpleProduct } from "../../types/types.ts";
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[] | SimpleProduct[];
  user: Usuario | null;
  setUser: (user: Usuario | null) => void;
  onEndReached?: () => void;      //Para el scroll infinito
  loadingMore?: boolean;           //Indicador de carga abajo
  emptyMessage?: string;           
}

export default function ProductGrid({
  products,
  user,
  setUser,
  onEndReached,
  loadingMore = false,
  emptyMessage = "No hay productos para mostrar."
}: ProductGridProps) {
  if (!products || products.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{emptyMessage}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      numColumns={2}
      contentContainerStyle={styles.gridContainer}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <ProductCard product={item} user={user} setUser={setUser} />
      )}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        loadingMore ? (
          <ActivityIndicator size="small" color={colors.primary} style={{ margin: 20 }} />
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    padding: 12,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 15,
    color: colors.surfaceContainerAlternative,
    textAlign: 'center',
  },
});