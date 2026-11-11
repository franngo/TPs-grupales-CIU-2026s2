
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { updateUserCart } from '../../services/api/cart.service';
import BlueButton from '../../components/BlueButton'; 
import ProductGallery from '../../components/ProductGallery'; // Importación agregada

const ProductDetail = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [amount, setAmount] = useState(1);

  // Mock temporal. Acá luego deberías hacer el fetch con getProductById(id)
  const mockProduct = {
    id: id as string,
    title: 'Green and Black Glasses',
    owner: { name: 'Emily Johnson' },
    price: 65.16,
    shipping: 55.19,
    images: ['https://placehold.co/400', 'https://placehold.co/401', 'https://placehold.co/402'],
    characteristics: [{ name: 'Brand', value: 'RayBan' }, { name: 'Color', value: 'Green' }],
    description: 'The Green and Black Glasses feature a bold combination of green and black colors...'
  };

  const handleAddToCart = async () => {
    try {
      await updateUserCart({ productId: mockProduct.id, amount: amount });
      
      Alert.alert('¡Éxito!', 'Producto agregado al carrito', [
        { text: 'Seguir comprando', style: 'cancel' },
        { text: 'Ir al carrito', onPress: () => router.push('/cart') }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al agregar al carrito.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{mockProduct.title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollPadding}>
        <View style={styles.whiteCard}>
          <Text style={styles.title}>{mockProduct.title}</Text>
          <Text style={styles.seller}>Por {mockProduct.owner.name}</Text>
          
          {/* Componente ProductGallery implementado */}
          <ProductGallery images={mockProduct.images} />
          
          <Text style={styles.price}>$ {mockProduct.price.toLocaleString('es-AR')}</Text>
          <Text style={styles.installments}>En 12 cuotas de $ {(mockProduct.price/12).toFixed(2)}</Text>
          <Text style={styles.shipping}>Shipping: $ {mockProduct.shipping}</Text>
          
          <View style={styles.amountContainer}>
            <Text style={styles.amountText}>Amount:</Text>
            <View style={styles.amountControls}>
              <TouchableOpacity onPress={() => setAmount(a => Math.max(1, a - 1))} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
              <Text style={styles.qtyValue}>{amount} unit</Text>
              <TouchableOpacity onPress={() => setAmount(a => a + 1)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.actionContainer}>
            <BlueButton title="Add to cart" onPress={handleAddToCart} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProductDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#FFD700', padding: 15, paddingTop: 40, flexDirection: 'row', alignItems: 'center' },
  backBtn: { marginRight: 15, paddingHorizontal: 10 },
  backIcon: { fontSize: 22, fontWeight: 'bold' },
  headerTitle: { fontWeight: '400', fontSize: 16, flex: 1, color: '#333' },
  scrollPadding: { paddingBottom: 40 },
  whiteCard: { backgroundColor: 'white', padding: 16, marginBottom: 10 },
  title: { fontSize: 16, fontWeight: '400', color: '#333' },
  seller: { fontSize: 12, color: '#999', marginBottom: 15 },
  price: { fontSize: 24, fontWeight: '400', marginTop: 10 },
  installments: { color: '#00a650', fontSize: 12, marginTop: 4 },
  shipping: { color: '#333', fontSize: 12, marginTop: 4 },
  amountContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 4, padding: 12, marginTop: 15 },
  amountText: { marginRight: 10, color: '#333' },
  amountControls: { flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'flex-end' },
  qtyBtn: { paddingHorizontal: 15, paddingVertical: 5, backgroundColor: '#ddd', borderRadius: 4 },
  qtyValue: { marginHorizontal: 15, fontWeight: 'bold' },
  actionContainer: { marginTop: 15 },
});