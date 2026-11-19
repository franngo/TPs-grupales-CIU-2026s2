import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styles } from '@/styles/components-styles/cartItems.style';

export default function CartItems({ items, onIncrement, onDecrement, onDelete }: any) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Productos</Text>
            {items.map((item: any) => (
                <View key={item.product.id} style={styles.card}>
                    <View style={styles.row}>
                        <Image source={{ uri: item.product.images[0] }} style={styles.image} />
                        <View style={styles.info}>
                            <Text style={styles.productTitle} numberOfLines={2}>{item.product.title}</Text>
                            <Text style={styles.seller}>Por {item.product.owner.name}</Text>
                            <TouchableOpacity onPress={() => onDelete(item.product.id)}>
                                <Text style={styles.deleteText}>Eliminar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.controlsRow}>
                        <View style={styles.quantityBox}>
                            <TouchableOpacity onPress={() => onDecrement(item.product.id)} style={styles.qtyBtn}>
                                <Text style={styles.qtyText}>-</Text>
                            </TouchableOpacity>
                            <Text style={styles.qtyValue}>{item.amount}</Text>
                            <TouchableOpacity onPress={() => onIncrement(item.product.id)} style={styles.qtyBtn}>
                                <Text style={styles.qtyText}>+</Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.price}>$ {item.product.price.toLocaleString('es-AR')}</Text>
                    </View>

                    <View style={styles.shippingRow}>
                        <Text style={styles.shippingText}>Envío</Text>
                        <Text style={styles.shippingPrice}>$ {(item.product.shipping?.price || 0).toLocaleString('es-AR')}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
}