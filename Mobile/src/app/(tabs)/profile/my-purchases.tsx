import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { styles } from '@/styles/pages-styles/myPurchases.style';

export default function MyPurchases() {
  const { user, isAuthenticated } = useAuth();
  const purchases = user?.purchaseHistory || [];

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
      {purchases.length > 0 ? (
        purchases.map((purchase, index) => (
          <View key={index} style={styles.purchaseCard}>
            <Text style={styles.purchaseDate}>
              Fecha: {new Date(purchase.date).toLocaleDateString()}
            </Text>
            
            {purchase.items.map((item, i) => (
              <View key={i} style={styles.purchaseSubitem}>
                <Text style={styles.itemTitle} numberOfLines={2}>
                  {item.product.title} (x{item.amount})
                </Text>
                <Text style={styles.itemPrice}>
                  ${item.product.price * item.amount}
                </Text>
              </View>
            ))}
          </View>
        ))
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyMessage}>No tienes compras registradas.</Text>
        </View>
      )}
    </ScrollView>
  );
}