import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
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


const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 24,
    },
    image: {
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: '400',
        textAlign: 'center',
        color: '#111',
        marginBottom: 24,
        paddingHorizontal: 20,
    },
});