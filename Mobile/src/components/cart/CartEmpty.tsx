import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import BlueButton from '../BlueButton'; // Ajustá según tu ruta real

const CartEmpty = () => {
  const router = useRouter();

  return (
    <View style={styles.background}>
      <View style={styles.container}>
        <Image 
          source={require('../../assets/Shopping-basket.svg')} 
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>Empezá un carrito de compras!</Text>
        <BlueButton title="Descubrir productos" onPress={() => router.push('/')} />
      </View>
    </View>
  );
}

export default CartEmpty;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#f5f5f5', // El fondo gris claro de la pantalla
    padding: 16,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white', // La tarjeta blanca del Figma
    borderRadius: 8,
    padding: 24,
  },
  image: {
    width: 120, // Ajustá según qué tan grande sea tu imagen original
    height: 120,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '400',
    textAlign: 'center',
    color: '#111',
    marginBottom: 24,
    paddingHorizontal: 20, // Para que el texto baje de línea si es muy largo
  },
});