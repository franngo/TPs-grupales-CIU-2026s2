import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, TextInput, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { updateUserCart } from '../../services/api/cart.service'; 
import { getProductById, getRelatedProducts, askQuestion, answerQuestion } from '../../services/api/product.service';
import BlueButton from '../../components/BlueButton'; 
import ProductGallery from '../../components/ProductGallery';
import { useAuth } from '../../context/AuthContext';
import { styles } from '../../styles/productDetails.style';

const ProductDetail = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState(1);

  // Estados para las preguntas
  const [newQuestion, setNewQuestion] = useState('');
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});

  const fetchProductData = async () => {
    try {
      setLoading(true);
      // Traemos el producto y los relacionados en paralelo
      const [productRes, relatedRes] = await Promise.all([
        getProductById(id as string),
        getRelatedProducts(id as string)
      ]);
      
      const productData = (productRes as any)?.data || productRes;
      setProduct(productData);

      const relatedData = (relatedRes as any)?.data || relatedRes;
      setRelatedProducts(relatedData?.items || relatedData || []);
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar la información del producto.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchProductData();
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


  const handleAskQuestion = async () => {
    if (!isAuthenticated) return Alert.alert('Error', 'Debes iniciar sesión para preguntar.');
    if (!newQuestion.trim()) return;

    try {
      await askQuestion(product.id, newQuestion);
      setNewQuestion(''); 
      fetchProductData(); 
    } catch (error) {
      Alert.alert('Error', 'No se pudo enviar la pregunta.');
    }
  };

  const handleAnswerQuestion = async (questionId: string) => {
    const text = answers[questionId];
    if (!text || !text.trim()) return;

    try {
      await answerQuestion(product.id, questionId, text);
      setAnswers(prev => ({ ...prev, [questionId]: '' }));
      fetchProductData(); 
    } catch (error: any) {
      // Si la API rechaza porque no sos el dueño (403 o similar)
      Alert.alert('Error', 'No se pudo enviar la respuesta. ¿Eres el dueño del producto?');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3483FA" />
      </View>
    );
  }

  if (!product) return null;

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
                  <Text style={styles.charKey}>[{c.name}]: <Text style={styles.charValue}>[{c.value}]</Text></Text>
                </View>
              ))}
            </View>
          </View>
        )}

        
        {product.description ? (
          <View style={styles.whiteCard}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>
        ) : null}

        
        {relatedProducts && relatedProducts.length > 0 && (
          <View style={styles.whiteCard}>
            <Text style={styles.sectionTitle}>Related Products</Text>
            <View style={styles.relatedGrid}>
              {relatedProducts.map((rp: any) => (
                <TouchableOpacity 
                  key={rp.id} 
                  style={styles.relatedCard}
                  onPress={() => router.push(`/product/${rp.id}`)}
                >
                  {rp.images && rp.images[0] && (
                    <Image source={{ uri: rp.images[0] }} style={styles.relatedImg} />
                  )}
                  <Text style={styles.relatedTitle} numberOfLines={1}>{rp.title}</Text>
                  <Text style={styles.relatedSeller} numberOfLines={1}>Por {rp.owner?.name}</Text>
                  <Text style={styles.relatedPrice}>$ {rp.price?.toLocaleString('es-AR')}</Text>
                  <Text style={styles.relatedInstallments}>En 12 cuotas de $ {(rp.price/12).toFixed(2)}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* PREGUNTAS */}
        <View style={styles.whiteCard}>
          <Text style={styles.sectionTitle}>Question</Text>
          
          <View style={styles.askBox}>
            <TextInput 
              style={styles.askInput}
              placeholder="Escribe tu pregunta..."
              placeholderTextColor="#999"
              value={newQuestion}
              onChangeText={setNewQuestion}
              multiline
            />
            <TouchableOpacity style={styles.askBtn} onPress={handleAskQuestion}>
              <Text style={styles.askBtnText}>Ask</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.sectionTitle}>Last questions</Text>
          
          {product.questions && product.questions.length > 0 ? (
            product.questions.map((q: any) => (
              <View key={q.id || Math.random()} style={styles.questionItem}>
                <Text style={styles.qText}>{q.text}</Text>
                
                {q.answer ? (
                  <View style={styles.answerBox}>
                    <Text style={styles.answerIcon}>↳</Text>
                    <Text style={styles.aText}>{q.answer}</Text>
                  </View>
                ) : (
               
                  <View style={styles.replyBox}>
                    <Text style={styles.answerIcon}>↳</Text>
                    <TextInput 
                      style={styles.replyInput}
                      placeholder="Answer"
                      value={answers[q.id] || ''}
                      onChangeText={(text) => setAnswers(prev => ({ ...prev, [q.id]: text }))}
                    />
                    <TouchableOpacity style={styles.replyBtn} onPress={() => handleAnswerQuestion(q.id)}>
                      <Text style={styles.replyBtnText}>Answer</Text>
                    </TouchableOpacity>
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