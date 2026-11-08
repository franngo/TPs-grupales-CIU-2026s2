
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';;
import CartItems from '../../components/CartItems';
import BlueButton from '../../components/BlueButton';

export default function Cart() {
  const router = useRouter();

  // Mock data basándonos en tu Web
  const mockItems = [
    { product: { id: '1', title: 'Green and Black Glasses', price: 65.16, shipping: { price: 55.19 }, images: ['https://placehold.co/100'], owner: { name: 'Emily Johnson' } }, amount: 1 }
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cart</Text>
      </View>

      <ScrollView style={styles.content}>
        <CartItems items={mockItems} onIncrement={() => {}} onDecrement={() => {}} onDelete={() => {}} />
      </ScrollView>

      <View style={styles.summaryContainer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Costos (2)</Text>
          <Text style={styles.summaryText}>$ 109</Text>
        </View>
        <View style={styles.summaryRowTotal}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalAmount}>$ 109.000</Text>
        </View>
        <BlueButton title="Comprar" onPress={() => router.push('/purchase')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#FFD700', padding: 15, paddingTop: 40 },
  headerTitle: { fontWeight: 'bold', fontSize: 18 },
  content: { flex: 1 },
  summaryContainer: { backgroundColor: 'white', padding: 20, borderTopWidth: 1, borderColor: '#ddd' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryRowTotal: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  summaryText: { color: '#666', fontSize: 14 },
  totalText: { fontWeight: 'bold', fontSize: 18 },
  totalAmount: { fontWeight: 'bold', fontSize: 18 }
});