import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function CartItems({ items, onIncrement, onDecrement, onDelete }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Productos</Text>
      {items.map((item: any) => (
        <View key={item.product.id} style={styles.card}>
          <View style={styles.row}>
            <Image source={{ uri: item.product.images[0] }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.productTitle} numberOfLines={2}>{item.product.title}</Text>
              <Text style={styles.seller}>Por {item.product.owner.name}</Text>
              <TouchableOpacity onPress={() => onDelete(item.product.id)}>
                <Text style={styles.deleteText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.controlsRow}>
            <View style={styles.quantityBox}>
              <TouchableOpacity onPress={() => onDecrement(item.product.id)} style={styles.qtyBtn}>
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{item.amount}</Text>
              <TouchableOpacity onPress={() => onIncrement(item.product.id)} style={styles.qtyBtn}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.price}>$ {item.product.price.toLocaleString('es-AR')}</Text>
          </View>

          <View style={styles.shippingRow}>
            <Text style={styles.shippingText}>Envío</Text>
            <Text style={styles.shippingPrice}>$ {(item.product.shipping?.price || 0).toLocaleString('es-AR')}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 15, elevation: 1 },
  row: { flexDirection: 'row', marginBottom: 15 },
  image: { width: 60, height: 60, resizeMode: 'contain', marginRight: 15 },
  info: { flex: 1 },
  productTitle: { fontWeight: '600', fontSize: 14, color: '#333' },
  seller: { fontSize: 12, color: '#666', marginVertical: 4 },
  deleteText: { fontSize: 12, color: '#3b82f6' },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  quantityBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 4 },
  qtyBtn: { paddingHorizontal: 12, paddingVertical: 4 },
  qtyText: { fontSize: 16, color: '#3b82f6' },
  qtyValue: { paddingHorizontal: 12, fontSize: 14 },
  price: { fontWeight: 'bold', fontSize: 16 },
  shippingRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 },
  shippingText: { color: '#666', fontSize: 14 },
  shippingPrice: { fontWeight: 'bold', fontSize: 14 }
});