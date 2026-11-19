import { View } from 'react-native';
import { styles } from '@/styles/components-styles/cartWithProducts.style';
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