import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { getProducts } from '../../services/api/product.service';
import ProductGrid from '../../components/product/ProductGrid';
import type { Product } from '../../types/types';

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [amountOfPages, setAmountOfPages] = useState(1);

  const cargarProductos = async (page: number) => {
    if (page === 1) setIsLoading(true);
    else setIsFetchingMore(true);

    try {
      const response = await getProducts(page);
      
      const dataRoot = response?.data || response;
      const nuevosProductos = dataRoot?.items || [];
      const totalPaginas = dataRoot?.amountOfPages || 1;

      if (page === 1) {
        setProducts(nuevosProductos);
      } else {
        setProducts(prev => [...prev, ...nuevosProductos]);
      }
      setAmountOfPages(totalPaginas);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    } finally {
      setIsLoading(false);
      setIsFetchingMore(false);
    }
  };

  useEffect(() => {
    cargarProductos(1);
  }, []);

  const handleLoadMore = useCallback(() => {
    if (!isLoading && !isFetchingMore && currentPage < amountOfPages) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      cargarProductos(nextPage);
    }
  }, [isLoading, isFetchingMore, currentPage, amountOfPages]);

  return (
    <View style={styles.container}>
      <View style={styles.yellowHeader}>
        <Text style={styles.headerText}>Latest updated products</Text>
      </View>
      
      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#3483FA" />
        </View>
      ) : (
        <ProductGrid 
          products={products}
          onEndReached={handleLoadMore}
          loadingMore={isFetchingMore}
        />
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  yellowHeader: { backgroundColor: '#FFD700', paddingVertical: 12, paddingHorizontal: 16 },
  headerText: { fontSize: 16, color: '#333' },
});