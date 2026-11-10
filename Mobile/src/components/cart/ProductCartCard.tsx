import { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ToastAndroid } from 'react-native';
import { updateUserCart, deleteProductUserCart } from '../../services/api/cart.service';

const ProductCartCard = ({ productInfo, refreshCart }: any) => {
  const { product, amount } = productInfo;
  const [productAmount, setProductAmount] = useState(amount);

  const handleDeleteItem = async () => {
    try {
      await deleteProductUserCart(product.id);
      refreshCart();
    } catch (error) {
      console.error("Error al eliminar", error);
    }
  };

  const handleUpdateAmount = async (newAmount: number) => {
    if (newAmount > 0) {
      try {
        await updateUserCart({ productId: product.id, amount: newAmount });
        setProductAmount(newAmount);
        refreshCart();
      } catch (error) {
        ToastAndroid.show("Error al actualizar la cantidad", ToastAndroid.SHORT);
      }
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={{ uri: product.images[0] }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.productTitle} numberOfLines={2}>{product.title}</Text>
          <Text style={styles.seller}>Por {product.owner.name}</Text>
          <TouchableOpacity onPress={handleDeleteItem}>
            <Text style={styles.deleteText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.controlsRow}>
        <View style={styles.quantityBox}>
          <TouchableOpacity onPress={() => handleUpdateAmount(productAmount - 1)} disabled={productAmount <= 1} style={styles.qtyBtn}>
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{productAmount}</Text>
          <TouchableOpacity onPress={() => handleUpdateAmount(productAmount + 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.price}>$ {(product.price * productAmount).toLocaleString('es-AR')}</Text>
      </View>

      <View style={styles.shippingRow}>
        <Text style={styles.shippingText}>Envío</Text>
        <Text style={styles.shippingPrice}>$ {(product.shipping?.price || 0).toLocaleString('es-AR')}</Text>
      </View>
    </View>
  );
}

export default ProductCartCard;
const styles = StyleSheet.create({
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