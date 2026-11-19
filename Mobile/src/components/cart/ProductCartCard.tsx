import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import type { CartItem } from '../../types/types';

interface ProductCartCardProps {
    productInfo: CartItem;
}

const ProductCartCard = ({ productInfo }: ProductCartCardProps) => {
    const { product, amount } = productInfo;
    const { user } = useAuth();
    const { updateItemAmount, removeItem } = useCart();

    const isOwner = Boolean(
        user?.id && product?.owner?.id && String(product.owner.id) === String(user.id)
    );

    const handleDeleteItem = () => {
        removeItem(product.id);
    };

    const handleUpdateAmount = (newAmount: number) => {
        if (isOwner || newAmount < 1) return;
        if (product.stock !== undefined && newAmount > product.stock) return;
        updateItemAmount(product.id, newAmount);
    };

    const isMinusDisabled = amount <= 1 || isOwner;
    const isPlusDisabled = isOwner || (product.stock !== undefined && amount >= product.stock);

    return (
        <View style={styles.card}>
            <View style={styles.topSection}>
                {/* COLUMNA IZQUIERDA: Imagen */}
                <Image source={{ uri: product.images?.[0] }} style={styles.image} />

                {/* COLUMNA DERECHA: Textos y Controles */}
                <View style={styles.info}>
                    <Text style={styles.productTitle} numberOfLines={2}>{product.title}</Text>
                    {product.owner && (
                        <Text style={styles.seller}>Por {product.owner.name}</Text>
                    )}
                    <TouchableOpacity onPress={handleDeleteItem}>
                        <Text style={styles.deleteText}>Eliminar</Text>
                    </TouchableOpacity>

                    {/* Controles ahora adentro de la columna derecha */}
                    <View style={styles.controlsRow}>
                        <View style={styles.quantityBox}>
                            <TouchableOpacity
                                onPress={() => handleUpdateAmount(amount - 1)}
                                disabled={isMinusDisabled}
                                style={styles.qtyBtn}
                            >
                                <Text style={[styles.qtyText, isMinusDisabled && styles.qtyTextDisabled]}>-</Text>
                            </TouchableOpacity>
                            <Text style={styles.qtyValue}>{amount}</Text>
                            <TouchableOpacity
                                onPress={() => handleUpdateAmount(amount + 1)}
                                disabled={isPlusDisabled}
                                style={styles.qtyBtn}
                            >
                                <Text style={[styles.qtyText, isPlusDisabled && styles.qtyTextDisabled]}>+</Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.price}>$ {(product.price * amount).toLocaleString('es-AR')}</Text>
                    </View>
                </View>
            </View>

            {/* Línea separadora y Envío */}
            <View style={styles.separator} />
            <View style={styles.shippingRow}>
                <Text style={styles.shippingText}>Envío</Text>
                <Text style={styles.shippingPrice}>$ {(product.shipping?.price || 0).toLocaleString('es-AR')}</Text>
            </View>
        </View>
    );
};

export default ProductCartCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    topSection: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    image: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginRight: 16,
    },
    info: {
        flex: 1,
    },
    productTitle: {
        fontWeight: '400',
        fontSize: 14,
        color: '#333',
    },
    seller: {
        fontSize: 12,
        color: '#888',
        marginVertical: 2,
    },
    deleteText: {
        fontSize: 12,
        color: '#3b82f6',
        marginBottom: 12,
    },
    controlsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e5e5e5',
        borderRadius: 4,
    },
    qtyBtn: {
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    qtyText: {
        fontSize: 16,
        color: '#3b82f6',
    },
    qtyTextDisabled: {
        color: '#ccc',
    },
    qtyValue: {
        paddingHorizontal: 8,
        fontSize: 14,
        color: '#333',
    },
    price: {
        fontWeight: '500',
        fontSize: 16,
        color: '#333',
    },
    separator: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 8,
    },
    shippingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 4,
    },
    shippingText: {
        fontWeight: '600',
        color: '#333',
        fontSize: 14,
    },
    shippingPrice: {
        fontWeight: '500',
        fontSize: 14,
        color: '#333',
    },
});