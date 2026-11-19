import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { styles } from '@/styles/pages-styles/sales.style';
import { Redirect } from 'expo-router';

export default function Sales() {
    const { user, isAuthenticated } = useAuth();
    const sales = user?.salesHistory || [];

    // Como el AuthContext tiene el usuario ACTUALIZADO (pues nos encargamos de que sea actualizado tras cada cambio en su estado),
    // no es necesario que se haga ninguna petición a la API para traer el usuario actual.

    if(!isAuthenticated) {
        return <Redirect href="/(tabs)/profile/login"/>
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            {sales.length > 0 ? (
                sales.map((sale, index) => (
                    <View key={index} style={styles.saleCard}>
                        <View style={styles.saleDetails}>
                            <Text style={styles.itemTitle} numberOfLines={2}>
                                {sale.product.title}
                            </Text>
                            <Text style={styles.itemSubtitle}>
                                Cantidad: {sale.amount} | Fecha: {new Date(sale.date).toLocaleDateString()}
                            </Text>
                            <Text style={styles.itemSubtitle}>
                                Comprador: {sale.user.name}
                            </Text>
                        </View>

                        <Text style={styles.itemPrice}>
                            ${sale.product.price * sale.amount}
                        </Text>
                    </View>
                ))
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyMessage}>No tienes ventas registradas.</Text>
                </View>
            )}
        </ScrollView>
    );
}