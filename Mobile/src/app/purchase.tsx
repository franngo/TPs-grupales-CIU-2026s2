import { View, Text, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import BlueButton from '../components/BlueButton';

export default function Purchase() {
  const router = useRouter();

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Purchase</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summaryCard}>
          <View style={styles.row}>
            <Text style={styles.boldText}>Total</Text>
            <Text style={styles.boldText}>$ 109.000</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.lightText}>Envío</Text>
            <Text style={styles.lightText}>$ 109</Text>
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Elegí cómo pagar</Text>
          
          <Text style={styles.label}>Name</Text>
          <TextInput style={styles.input} placeholder="Placeholder..." />

          <Text style={styles.label}>Card Number</Text>
          <TextInput style={styles.input} placeholder="Placeholder..." keyboardType="numeric" />

          <Text style={styles.label}>CVV</Text>
          <TextInput style={styles.input} placeholder="Placeholder..." keyboardType="numeric" />

          <Text style={styles.label}>Expiration date</Text>
          <TextInput style={styles.input} placeholder="Placeholder..." />

          <View style={styles.btnContainer}>
            <BlueButton title="Comprar" onPress={() => alert('Compra realizada')} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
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
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 15, backgroundColor: '#fafafa' },
  btnContainer: { marginTop: 10 }
});