import { View, Text, StyleSheet, FlatList } from 'react-native';
import ProductCartCard from './ProductCartCard';
import { useCart } from '../../context/CartContext';

const ListProducts = () => {
  const { cartItems } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Productos</Text>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id.toString()}
        renderItem={({ item }) => <ProductCartCard productInfo={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ListProducts;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  title: { fontSize: 18, fontWeight: 'bold', padding: 15, backgroundColor: 'white' },
  listContainer: { padding: 15, paddingBottom: 100 },
});