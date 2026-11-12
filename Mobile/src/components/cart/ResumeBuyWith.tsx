import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import BlueButton from '../BlueButton';

const ResumeBuyWith = ({ products }: any) => {
  const router = useRouter();

  const totalProducts = products.reduce((total: number, item: any) => total + (item.product.price * item.amount), 0);
  const totalShipping = products.reduce((total: number, item: any) => total + (item.product.shipping?.price || 0), 0);
  const totalAmount = totalProducts + totalShipping;

  return (
    <View style={styles.summaryContainer}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>Envíos ({products.length})</Text>
        <Text style={styles.summaryText}>$ {totalShipping.toLocaleString('es-AR')}</Text>
      </View>
      <View style={styles.summaryRowTotal}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalAmount}>$ {totalAmount.toLocaleString('es-AR')}</Text>
      </View>
      <BlueButton title="Comprar" onPress={() => router.push('/purchase')} />
    </View>
  );
}
export default ResumeBuyWith;
const styles = StyleSheet.create({
  summaryContainer: { backgroundColor: 'white', padding: 20, borderTopWidth: 1, borderColor: '#ddd' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryRowTotal: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  summaryText: { color: '#666', fontSize: 14 },
  totalText: { fontWeight: 'bold', fontSize: 18 },
  totalAmount: { fontWeight: 'bold', fontSize: 18 }
});