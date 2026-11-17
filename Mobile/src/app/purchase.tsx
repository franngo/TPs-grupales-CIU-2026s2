import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import BlueButton from '../components/BlueButton';
import { purchaseSchema, type PurchaseFormValues } from '../form/purchase.schema';
import { getUserCart } from '../services/api/cart.service';
import { purchase } from '../services/api/purchase.service';
import { useAuth } from '../context/AuthContext';

export default function Purchase() {
  const router = useRouter();
  const { isAuthenticated, refreshUser } = useAuth();

  // Estados del resumen del carrito
  const [loadingCart, setLoadingCart] = useState(true);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalShipping, setTotalShipping] = useState(0);

  // Estados del formulario
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof PurchaseFormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);


  useEffect(() => {
    const loadCartSummary = async () => {
      if (!isAuthenticated) {
        router.replace('/profile/login');
        return;
      }

      try {
        const response = await getUserCart();
        const items = response?.data?.items || [];

        if (items.length === 0) {
          Alert.alert('Carrito vacío', 'No tenés productos en el carrito para comprar.', [
            { text: 'Volver', onPress: () => router.replace('/(tabs)/cart') },
          ]);
          return;
        }

        const productsSum = items.reduce(
          (acc: number, item: any) => acc + item.product.price * item.amount,
          0
        );
        const shippingSum = items.reduce(
          (acc: number, item: any) => acc + (item.product.shipping?.price || 0),
          0
        );

        setTotalShipping(shippingSum);
        setTotalAmount(productsSum + shippingSum);
      } catch (error) {
        Alert.alert('Error', 'No se pudo cargar el resumen de tu carrito.');
        router.back();
      } finally {
        setLoadingCart(false);
      }
    };

    loadCartSummary();
  }, [isAuthenticated]);


const handleExpirationChange = (text: string) => {
  // Si el usuario está borrando justo la barra, dejamos que borre normal
  if (text.length < expirationDate.length) {
    setExpirationDate(text);
    return;
  }

  const cleaned = text.replace(/[^\d]/g, '');
  if (cleaned.length < 4) {
    setExpirationDate(cleaned);
  } else if (cleaned.length === 4) {
    setExpirationDate(`${cleaned}/`);
  } else {
    setExpirationDate(`${cleaned.slice(0, 4)}/${cleaned.slice(4, 6)}`);
  }
};

  const handleConfirmPurchase = async () => {
    const result = purchaseSchema.safeParse({
      name,
      cardNumber,
      cvv,
      expirationDate,
    });

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof PurchaseFormValues, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof PurchaseFormValues;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      // Ejecutamos POST /purchase en el backend (que vacía el carrito automáticamente)
      await purchase(result.data);

      // Refrescamos el usuario para actualizar su historial de compras en tiempo real
      await refreshUser();

      Alert.alert(
        '¡Compra realizada con éxito!',
        'Tu pedido fue procesado correctamente.',
        [
          {
            text: 'Ir al inicio',
            onPress: () => router.replace('/(tabs)'),
          },
        ]
      );
    } catch (error: any) {
      const serverMsg =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        'No se pudo procesar la compra. Verificá los datos o el stock.';
      Alert.alert('Error en la compra', serverMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCart) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3483FA" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Purchase</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.summaryCard}>
          <View style={styles.row}>
            <Text style={styles.boldText}>Total</Text>
            <Text style={styles.boldText}>$ {totalAmount.toLocaleString('es-AR')}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.lightText}>Envío</Text>
            <Text style={styles.lightText}>$ {totalShipping.toLocaleString('es-AR')}</Text>
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Elegí cómo pagar</Text>

          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={[styles.input, errors.name && styles.inputError]}
            placeholder="Nombre como figura en la tarjeta"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

          <Text style={styles.label}>Card Number</Text>
          <TextInput
            style={[styles.input, errors.cardNumber && styles.inputError]}
            placeholder="1234567812345678"
            value={cardNumber}
            onChangeText={setCardNumber}
            keyboardType="numeric"
            maxLength={19}
          />
          {errors.cardNumber && <Text style={styles.errorText}>{errors.cardNumber}</Text>}

          <Text style={styles.label}>CVV</Text>
          <TextInput
            style={[styles.input, errors.cvv && styles.inputError]}
            placeholder="123"
            value={cvv}
            onChangeText={setCvv}
            keyboardType="numeric"
            maxLength={4}
            secureTextEntry
          />
          {errors.cvv && <Text style={styles.errorText}>{errors.cvv}</Text>}

          <Text style={styles.label}>Fecha de expiración(YYYY/MM)</Text>
         <TextInput
             style={[styles.input, errors.expirationDate && styles.inputError]}
             placeholder="2028/05"
             value={expirationDate}
             onChangeText={handleExpirationChange}
             keyboardType="numbers-and-punctuation"
             maxLength={7}
          />
          {errors.expirationDate && <Text style={styles.errorText}>{errors.expirationDate}</Text>}

          <View style={styles.btnContainer}>
            <BlueButton
              title={submitting ? 'Procesando...' : 'Comprar'}
              onPress={handleConfirmPurchase}
              disabled={submitting}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { backgroundColor: '#FFD700', padding: 15, paddingTop: 40, flexDirection: 'row', alignItems: 'center' },
  backBtn: { marginRight: 15 },
  backIcon: { fontSize: 20, fontWeight: 'bold' },
  headerTitle: { fontWeight: 'bold', fontSize: 18 },
  content: { padding: 15 },
  summaryCard: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
  boldText: { fontWeight: 'bold', fontSize: 16 },
  lightText: { color: '#666', fontSize: 14 },
  formCard: { backgroundColor: 'white', padding: 15, borderRadius: 8 },
  formTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  label: { fontSize: 12, color: '#666', marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 10, backgroundColor: '#fafafa' },
  inputError: { borderColor: '#dc2626' },
  errorText: { color: '#dc2626', fontSize: 12, marginBottom: 10, marginTop: -4 },
  btnContainer: { marginTop: 10 },
});