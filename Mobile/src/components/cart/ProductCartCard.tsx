import { View, Text, Image, TouchableOpacity } from 'react-native';
import type { CartItem } from '@/types/types';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { styles } from '@/styles/components-styles/productCartCard.style';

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
                <Image source={{ uri: product.images?.[0] }} style={styles.image} />

                <View style={styles.info}>
                    <Text style={styles.productTitle} numberOfLines={2}>{product.title}</Text>
                    {product.owner && (
                        <Text style={styles.seller}>Por {product.owner.name}</Text>
                    )}
                    <TouchableOpacity onPress={handleDeleteItem}>
                        <Text style={styles.deleteText}>Eliminar</Text>
                    </TouchableOpacity>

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

            <View style={styles.separator} />
            <View style={styles.shippingRow}>
                <Text style={styles.shippingText}>Envío</Text>
                <Text style={styles.shippingPrice}>$ {(product.shipping?.price || 0).toLocaleString('es-AR')}</Text>
            </View>
        </View>
    );
};

export default ProductCartCard;