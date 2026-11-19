import { View, Text, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import BlueButton from '../BlueButton';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { styles } from '@/styles/components-styles/resumeBuyWith.style';

const ResumeBuyWith = () => {
    const router = useRouter();
    const { isAuthenticated, user } = useAuth();
    const { cartItems, totalShipping, totalAmount } = useCart();

    const handleBuyPress = () => {
        if (!isAuthenticated) {
            router.push('/profile/login');
            return;
        }

        const hasOwnProduct = cartItems.some(
            (item) => user && item.product?.owner?.id && String(item.product.owner.id) === String(user.id)
        );

        if (hasOwnProduct) {
            Alert.alert(
                'Acción no permitida',
                'Tenés un producto propio en el carrito. Eliminalo antes de continuar con la compra.'
            );
            return;
        }

        router.push('/purchase');
    };

    return (
        <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>Envíos ({cartItems.length})</Text>
                <Text style={styles.summaryText}>$ {totalShipping.toLocaleString('es-AR')}</Text>
            </View>
            <View style={styles.summaryRowTotal}>
                <Text style={styles.totalText}>Total</Text>
                <Text style={styles.totalAmount}>$ {totalAmount.toLocaleString('es-AR')}</Text>
            </View>
            <BlueButton title="Comprar" onPress={handleBuyPress} />
        </View>
    );
};

export default ResumeBuyWith;