import { View, Text, FlatList } from 'react-native';
import { styles } from '@/styles/components-styles/listProducts.style';
import ProductCartCard from './ProductCartCard';
import { useCart } from '@/context/CartContext';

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