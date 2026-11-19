import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { styles } from '@/styles/components-styles/cartEmpty.style';
import BlueButton from '../BlueButton';
import ShoppingBasket from '../../../assets/Shopping-basket.svg';

const CartEmpty = () => {
    const router = useRouter();

    return (
        <View style={styles.background}>
            <View style={styles.container}>
                <ShoppingBasket width={120} height={120} style={styles.image} />

                <Text style={styles.title}>Empezá un carrito de compras!</Text>
                <BlueButton title="Descubrir productos" onPress={() => router.push('/')} />
            </View>
        </View>
    );
};

export default CartEmpty;