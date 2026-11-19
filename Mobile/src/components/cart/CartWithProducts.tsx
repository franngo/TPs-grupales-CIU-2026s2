import { View, StyleSheet } from 'react-native';
import ListProducts from './ListProducts';
import ResumeBuyWith from './ResumeBuyWith';

const CartWithProducts = () => {
  return (
    <View style={styles.container}>
      <ListProducts />
      <ResumeBuyWith />
    </View>
  );
};

export default CartWithProducts;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between' },
});