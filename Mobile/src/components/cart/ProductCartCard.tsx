import { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ToastAndroid } from 'react-native';
import { updateUserCart, deleteProductUserCart } from '../../services/api/cart.service';
import { useAuth } from '../../context/AuthContext';

const ProductCartCard = ({ productInfo, refreshCart }: any) => {
  const { product, amount } = productInfo;
  const [productAmount, setProductAmount] = useState(amount);
  const { user } = useAuth();

  const isOwner = Boolean(user && product?.owner?.id === user.id);

  const handleDeleteItem = async () => {
    try {
      await deleteProductUserCart(product.id);
      refreshCart();
    } catch (error) {
      console.error("Error al eliminar", error);
    }
  };

  const handleUpdateAmount = async (newAmount: number) => {
    if (isOwner) return;
    if (newAmount > 0) {
      try {
        const responseCarrito = await updateUserCart({ productId: product.id, amount: newAmount });
        setProductAmount(newAmount);
        refreshCart()
      } catch (error) {
        console.error('Error al actualizar cantidad', error);
      }
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.topSection}>
        {/* COLUMNA IZQUIERDA: Imagen */}
        <Image source={{ uri: product.images[0] }} style={styles.image} />
        
        {/* COLUMNA DERECHA: Textos y Controles */}
        <View style={styles.info}>
          <Text style={styles.productTitle} numberOfLines={2}>{product.title}</Text>
          <Text style={styles.seller}>Por {product.owner.name}</Text>
          <TouchableOpacity onPress={handleDeleteItem}>
            <Text style={styles.deleteText}>Eliminar</Text>
          </TouchableOpacity>
          
          {/* Controles ahora adentro de la columna derecha */}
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
        </View>
      </View>

      {/* Línea separadora y Envío */}
      <View style={styles.separator} />
      <View style={styles.shippingRow}>
        <Text style={styles.shippingText}>Envío</Text>
        <Text style={styles.shippingPrice}>$ {(product.shipping?.price || 0).toLocaleString('es-AR')}</Text>
      </View>
    </View>
  );
}

export default ProductCartCard;

const styles = StyleSheet.create({
  card: { 
    backgroundColor: 'white', 
    padding: 16, 
    borderRadius: 8, 
    marginBottom: 16, 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 5 
  },
  topSection: { 
    flexDirection: 'row', 
    marginBottom: 12 
  },
  image: { 
    width: 60, 
    height: 60, 
    resizeMode: 'contain', 
    marginRight: 16 
  },
  info: { 
    flex: 1 
  },
  productTitle: { 
    fontWeight: '400', 
    fontSize: 14, 
    color: '#333' 
  },
  seller: { 
    fontSize: 12, 
    color: '#888', 
    marginVertical: 2 
  },
  deleteText: { 
    fontSize: 12, 
    color: '#3b82f6', // Azul del texto "Eliminar"
    marginBottom: 12 
  },
  controlsRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  quantityBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: '#e5e5e5', 
    borderRadius: 4 
  },
  qtyBtn: { 
    paddingHorizontal: 12, 
    paddingVertical: 4 
  },
  qtyText: { 
    fontSize: 16, 
    color: '#3b82f6' // Azul de los botones + y -
  },
  qtyValue: { 
    paddingHorizontal: 8, 
    fontSize: 14,
    color: '#333'
  },
  price: { 
    fontWeight: '500', 
    fontSize: 16,
    color: '#333'
  },
  separator: {
    height: 1,
    backgroundColor: '#eee', // Línea gris clara
    marginVertical: 8
  },
  shippingRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingTop: 4
  },
  shippingText: { 
    fontWeight: '600',
    color: '#333', 
    fontSize: 14 
  },
  shippingPrice: { 
    fontWeight: '500', 
    fontSize: 14,
    color: '#333'
  }
});