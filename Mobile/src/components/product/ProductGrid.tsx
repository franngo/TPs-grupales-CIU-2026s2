import React from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../../constants/colors';
import type { Product, SimpleProduct } from '../../types/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: (Product | SimpleProduct)[];
  onEndReached?: () => void;
  loadingMore?: boolean;
  emptyMessage?: string;
  footerComponent?: React.ReactElement; // <-- Agregamos esta prop
}

const ProductGrid = ({
  products,
  onEndReached,
  loadingMore = false,
  emptyMessage = 'No hay productos para mostrar.',
  footerComponent,
}: ProductGridProps) => {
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
      renderItem={({ item }) => <ProductCard product={item} />}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        footerComponent ? (
          footerComponent
        ) : loadingMore ? (
          <ActivityIndicator size="small" color={colors.primary} style={{ margin: 20 }} />
        ) : undefined
      }
    />
  );
};

export default ProductGrid;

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