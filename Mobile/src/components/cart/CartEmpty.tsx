import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import BlueButton from '../BlueButton';

const CartEmpty = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Empezá un carrito de compras!</Text>
      <BlueButton title="Descubrir productos" onPress={() => router.push('/')} />
    </View>
  );
}

export default CartEmpty;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
    padding: 20,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    color: '#333',
  },
});