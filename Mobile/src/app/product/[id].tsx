import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { updateUserCart } from '../../services/api/cart.service'; 
import { getProductById } from '../../services/api/product.service';
import BlueButton from '../../components/BlueButton'; 
import ProductGallery from '../../components/ProductGallery';
import { useAuth } from '../../context/AuthContext';

const ProductDetail = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState(1);

useEffect(() => {
    if (id) {
      setLoading(true);
      getProductById(id as string)
        .then((response: any) => {
         
          const productData = response?.data || response;
          setProduct(productData);
        })
        .catch((error) => {
          Alert.alert('Error', 'No se pudo cargar la información del producto.');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id]);



  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      Alert.alert(
        'Iniciá sesión', 
        'Necesitás estar logueado para agregar productos al carrito.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Ir al Login', onPress: () => router.push('/profile/login') }
        ]
      );
      return; 
    }

   
    try {
      await updateUserCart({ productId: product.id, amount: amount });
      
      Alert.alert('¡Éxito!', 'Producto agregado al carrito', [
        { text: 'Seguir comprando', style: 'cancel' },
        { text: 'Ir al carrito', onPress: () => router.push('/cart') }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al agregar al carrito.');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3483FA" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Producto no encontrado.</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
          <Text style={{ color: '#3483FA' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{product.title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollPadding}>
        <View style={styles.whiteCard}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.seller}>Por {product.owner?.name}</Text>
          
          {product.images && product.images.length > 0 && (
            <ProductGallery images={product.images} />
          )}
          
          <Text style={styles.price}>$ {product.price?.toLocaleString('es-AR')}</Text>
          <Text style={styles.installments}>En 12 cuotas de $ {(product.price / 12).toFixed(2)}</Text>
          <Text style={styles.shipping}>
            Envío: $ {product.shipping?.price ? product.shipping.price.toLocaleString('es-AR') : 'Gratis'}
          </Text>
          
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

     
        {product.characteristics && product.characteristics.length > 0 && (
          <View style={styles.whiteCard}>
            <Text style={styles.sectionTitle}>Characteristics</Text>
            <View style={styles.grid}>
              {product.characteristics.map((c: any, i: number) => (
                <View key={i} style={styles.gridItem}>
                  <Text style={styles.charKey}>[{c.name}]</Text>
                  <Text style={styles.charValue}>[{c.value}]</Text>
                </View>
              ))}
            </View>
          </View>
        )}
        {/* DESCRIPCIÓN */}
        {product.description ? (
          <View style={styles.whiteCard}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>
        ) : null}

        {/* PREGUNTAS */}
        <View style={styles.whiteCard}>
          <Text style={styles.sectionTitle}>Question</Text>
          
          {/* Caja para hacer una nueva pregunta */}
          <View style={styles.askBox}>
            {/* Si querés hacerlo funcional luego, cambiá este Text por un TextInput de React Native */}
            <Text style={styles.askText}>The Green and Black glasses feature...</Text>
            <TouchableOpacity style={styles.askBtn}>
              <Text style={styles.askBtnText}>Ask</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.sectionTitle}>Last questions</Text>
          
          {product.questions && product.questions.length > 0 ? (
            product.questions.map((q: any, i: number) => (
              <View key={i} style={styles.questionItem}>
                {/* Asumo que el DTO de preguntas tiene una propiedad "text" o "question", ajustá el nombre si es distinto */}
                <Text style={styles.qText}>{q.text}</Text>
                
     
                {q.answer && (
                  <View style={styles.answerBox}>
                    <Text style={styles.answerIcon}>↳</Text>
                    <Text style={styles.aText}>{q.answer}</Text>
                  </View>
                )}
              </View>
            ))
          ) : (
            <Text style={styles.noQuestions}>No questions there</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default ProductDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#333' },
    grid: { flexDirection: 'row', flexWrap: 'wrap' },
    gridItem: { width: '50%', marginBottom: 10, paddingRight: 10 },
    charKey: { fontWeight: 'bold', color: '#333', fontSize: 13 },
    charValue: { color: '#666', fontSize: 13 },
    descriptionText: { color: '#444', lineHeight: 20 },
  askBox: { borderWidth: 1, borderColor: '#e5e5e5', borderRadius: 8, padding: 15, marginBottom: 20 },
  askText: { color: '#999', marginBottom: 10 },
  askBtn: { backgroundColor: '#3b82f6', alignSelf: 'flex-end', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 4 },
  askBtnText: { color: 'white', fontWeight: 'bold' },
  noQuestions: { color: '#999', textAlign: 'center', marginTop: 10 },
  questionItem: { marginBottom: 15 },
  qText: { color: '#333', fontWeight: '500', fontSize: 14 },
  answerBox: { flexDirection: 'row', marginTop: 5, paddingLeft: 10 },
  answerIcon: { color: '#999', marginRight: 5, fontSize: 14 },
  aText: { color: '#666', flex: 1, fontSize: 13 },
});
