import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import BlueButton from '../components/BlueButton';
import { purchaseSchema, type PurchaseFormValues } from '@/form/purchase.schema';
import { purchase } from '@/services/api/purchase.service';
import { styles } from '@/styles/pages-styles/purchase.style';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Purchase() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, refreshUser } = useAuth();
  const { cartItems, loading: cartLoading, totalAmount, totalShipping, clearCart } = useCart();

  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof PurchaseFormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const purchaseCompletedRef = useRef(false);
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    if (authLoading || cartLoading || purchaseCompletedRef.current) return;

    if (!isAuthenticated) {
      router.replace('/profile/login');
      return;
    }

        if (cartItems.length === 0 && !submitting) {
            Alert.alert('Carrito vacío', 'No tenés productos en el carrito para comprar.', [
                { text: 'Volver', onPress: () => router.replace('/(tabs)/cart') },
            ]);
        }
    }, [authLoading, cartLoading, isAuthenticated, cartItems.length, submitting, router]);

    const handleExpirationChange = (text: string) => {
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

  const scrollToPosition = (y: number) => {
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y, animated: true });
    }, 150);
  };

  const handleConfirmPurchase = async () => {
      if (!isAuthenticated) {
          router.replace('/profile/login');
          return;
      }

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
          await purchase(result.data);
          purchaseCompletedRef.current = true;
          setPurchaseSuccess(true);

          router.dismissAll();
          router.replace('/(tabs)');

          Alert.alert(
              '¡Compra realizada con éxito!',
              'Tu pedido fue procesado correctamente.',
              [{text: 'Aceptar'}]
          );

          setTimeout(() => {
              clearCart();
              refreshUser();
          }, 100);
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

      if (authLoading || cartLoading || purchaseSuccess) {
          return (
              <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
                  <View style={styles.header}>
                      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                          <Text style={styles.backIcon}>{"<"}</Text>
                      </TouchableOpacity>
                      <Text style={styles.headerTitle}>Compra</Text>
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

                          <Text style={styles.label}>Nombre y Apellido</Text>
                          <TextInput
                              style={[styles.input, errors.name && styles.inputError]}
                              placeholder="Nombre como figura en la tarjeta"
                              value={name}
                              onChangeText={setName}
                              autoCapitalize="words"
                          />
                          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

                          <Text style={styles.label}>Número de Tarjeta</Text>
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

                          <Text style={styles.label}>Fecha de Vencimiento (AAAA/MM)</Text>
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

      return (
          <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}
              style={styles.container}
          >
              <View style={styles.header}>
                  <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                      <Text style={styles.backIcon}>{"<"}</Text>
                  </TouchableOpacity>
                  <Text style={styles.headerTitle}>Compra</Text>
              </View>

              <ScrollView
                  ref={scrollViewRef}
                  contentContainerStyle={styles.content}
                  keyboardShouldPersistTaps="handled"
                  showsVerticalScrollIndicator={false}
              >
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

                      <Text style={styles.label}>Nombre y Apellido</Text>
                      <TextInput
                          style={[styles.input, errors.name && styles.inputError]}
                          placeholder="Nombre como figura en la tarjeta"
                          value={name}
                          onChangeText={setName}
                          autoCapitalize="words"
                          onFocus={() => scrollToPosition(80)}
                      />
                      {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

                      <Text style={styles.label}>Número de Tarjeta</Text>
                      <TextInput
                          style={[styles.input, errors.cardNumber && styles.inputError]}
                          placeholder="1234567812345678"
                          value={cardNumber}
                          onChangeText={setCardNumber}
                          keyboardType="numeric"
                          maxLength={19}
                          onFocus={() => scrollToPosition(150)}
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
                          onFocus={() => scrollToPosition(220)}
                      />
                      {errors.cvv && <Text style={styles.errorText}>{errors.cvv}</Text>}

                      <Text style={styles.label}>Fecha de Vencimiento (AAAA/MM)</Text>
                      <TextInput
                          style={[styles.input, errors.expirationDate && styles.inputError]}
                          placeholder="2028/05"
                          value={expirationDate}
                          onChangeText={handleExpirationChange}
                          keyboardType="numbers-and-punctuation"
                          maxLength={7}
                          onFocus={() => scrollToPosition(300)}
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
}
