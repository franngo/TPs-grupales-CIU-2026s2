import { View, StyleSheet } from 'react-native';
import ListProducts from './ListProducts';
import ResumeBuyWith from './ResumeBuyWith';

const CartWithProducts = ({ products, refreshCart }: any) => {
  return (
    <View style={styles.container}>
      <ListProducts products={products} refreshCart={refreshCart} />
      <ResumeBuyWith products={products}  />
    </View>
  );
}

export default CartWithProducts;
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between' },
});