import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useNavigation, useFocusEffect } from 'expo-router';
import { getProducts } from '../../services/api/product.service';
import ProductGrid from '../../components/product/ProductGrid';
import type { Product } from '../../types/types';

const Home = () => {
  const navigation = useNavigation();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false); //si se está cargando por primera vez el componente
  const [loadingMore, setLoadingMore] = useState(false); //si se están cargando más páginas
  const [currentPage, setCurrentPage] = useState(1);
  const [amountOfPages, setAmountOfPages] = useState(1);

  const cargarProductos = async (page: number) => {
    if (page === 1) {
      setIsLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const response = await getProducts(page);
      const dataRoot = response?.data || response;
      const nuevosProductos = dataRoot?.items || [];
      const totalPaginas = dataRoot?.amountOfPages || 1;

      setProducts(prev => [...prev, ...nuevosProductos]);
      setAmountOfPages(totalPaginas);
      setCurrentPage(page);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    } finally {
      setIsLoading(false);
      setLoadingMore(false);
    }
  };

  // Se ejecuta cada vez que entras a la pestaña Home desde otra vista
  useFocusEffect(
    useCallback(() => {
      cargarProductos(1);
    }, [])
  );

  // Se ejecuta si ya estás en Home (ej. página 40) y volvés a tocar el tab "Inicio"
  useEffect(() => {
    const unsubscribe = (navigation as any).addListener('tabPress', () => {
      if (currentPage !== 1) {
        cargarProductos(1);
      }
    });

    return unsubscribe;
  }, [navigation, currentPage]);

  //¿no lo usamos más porque usamos scroll infinito?
  const renderPagination = () => {
    if (amountOfPages <= 1) return undefined;

    return (
      <View style={styles.paginationContainer}>
        <TouchableOpacity
          style={[styles.pageBtn, currentPage === 1 && styles.pageBtnDisabled]}
          disabled={currentPage === 1}
          onPress={() => cargarProductos(currentPage - 1)}
        >
          <Text style={[styles.pageBtnText, currentPage === 1 && styles.pageBtnTextDisabled]}>
            {"< Anterior"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.pageInfo}>
          Página {currentPage} de {amountOfPages}
        </Text>

        <TouchableOpacity
          style={[styles.pageBtn, currentPage === amountOfPages && styles.pageBtnDisabled]}
          disabled={currentPage === amountOfPages}
          onPress={() => cargarProductos(currentPage + 1)}
        >
          <Text style={[styles.pageBtnText, currentPage === amountOfPages && styles.pageBtnTextDisabled]}>
            {"Siguiente >"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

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
          onEndReached={() => cargarProductos(currentPage + 1)} 
          loadingMore={loadingMore}
        />
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  yellowHeader: { backgroundColor: '#FFE600', paddingVertical: 12, paddingHorizontal: 16 },
  headerText: { fontSize: 16, color: '#333' },
  
  // Estilos del paginador
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginTop: 8,
    marginBottom: 20,
  },
  pageBtn: {
    backgroundColor: '#3483FA',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  pageBtnDisabled: {
    backgroundColor: '#e0e0e0',
  },
  pageBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  pageBtnTextDisabled: {
    color: '#999',
  },
  pageInfo: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
});