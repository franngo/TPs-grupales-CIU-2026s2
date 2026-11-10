import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ProductGallery from '../../components/ProductGallery';
import BlueButton from '../../components/BlueButton';

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const mockProduct = {
    title: 'Green and Black Glasses',
    owner: { name: 'Emily Johnson' },
    price: 65.16,
    shipping: 55.19,
    images: ['https://placehold.co/400', 'https://placehold.co/401', 'https://placehold.co/402'],
    characteristics: [{ name: 'KEY1', value: 'Value' }, { name: 'KEY2', value: 'Value' }],
    description: 'The Green and Black Glasses feature a bold combination of green and black colors...'
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{mockProduct.title}</Text>
      </View>

      <ScrollView>
        {/* INFO PRINCIPAL Y GALERÍA Y PROBAMOS EL ARCHIVO DE NUEVO DE NUEVO de nuevo*/}
        <View style={styles.whiteCard}>
          <Text style={styles.title}>{mockProduct.title}</Text>
          <Text style={styles.seller}>Por {mockProduct.owner.name}</Text>
          <ProductGallery images={mockProduct.images} />
          
          <Text style={styles.price}>$ {mockProduct.price.toLocaleString('es-AR')}</Text>
          <Text style={styles.installments}>En 12 cuotas de $ {(mockProduct.price/12).toFixed(2)}</Text>
          <Text style={styles.shipping}>Shipping: $ {mockProduct.shipping}</Text>
          
          <View style={styles.actionContainer}>
            <BlueButton title="Add to cart" onPress={() => alert('Agregado!')} />
          </View>
        </View>

        {/* CARACTERÍSTICAS */}
        <View style={styles.whiteCard}>
          <Text style={styles.sectionTitle}>Characteristics</Text>
          <View style={styles.grid}>
            {mockProduct.characteristics.map((c, i) => (
              <View key={i} style={styles.gridItem}>
                <Text style={styles.charKey}>[{c.name}]</Text>
                <Text style={styles.charValue}>[{c.value}]</Text>
              </View>
            ))}
          </View>
        </View>

        {/* DESCRIPCIÓN */}
        <View style={styles.whiteCard}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.descriptionText}>{mockProduct.description}</Text>
        </View>

        {/* PREGUNTAS (Simplificado para el layout) */}
        <View style={styles.whiteCard}>
          <Text style={styles.sectionTitle}>Question</Text>
          <View style={styles.askBox}>
            <Text style={styles.askText}>The Green and Black glasses feature...</Text>
            <TouchableOpacity style={styles.askBtn}><Text style={styles.askBtnText}>Ask</Text></TouchableOpacity>
          </View>
          <Text style={styles.sectionTitle}>Last questions</Text>
          <Text style={styles.noQuestions}>No questions there</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#FFD700', padding: 15, paddingTop: 40, flexDirection: 'row', alignItems: 'center' },
  backBtn: { marginRight: 15 },
  backIcon: { fontSize: 20, fontWeight: 'bold' },
  headerTitle: { fontWeight: 'bold', fontSize: 18, flex: 1 },
  whiteCard: { backgroundColor: 'white', padding: 20, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  seller: { fontSize: 14, color: '#666', marginBottom: 15 },
  price: { fontSize: 24, fontWeight: 'bold', marginTop: 15 },
  installments: { color: '#00a650', fontSize: 14, marginTop: 5 },
  shipping: { color: '#666', fontSize: 14, marginTop: 5 },
  actionContainer: { marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  gridItem: { width: '50%', marginBottom: 10 },
  charKey: { fontWeight: 'bold', color: '#333' },
  charValue: { color: '#666' },
  descriptionText: { color: '#444', lineHeight: 20 },
  askBox: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 15, marginBottom: 20 },
  askText: { color: '#666', marginBottom: 10 },
  askBtn: { backgroundColor: '#3b82f6', alignSelf: 'flex-end', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 4 },
  askBtnText: { color: 'white', fontWeight: 'bold' },
  noQuestions: { color: '#999', textAlign: 'center', marginTop: 10 }
});