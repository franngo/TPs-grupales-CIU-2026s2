import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '../../../context/AuthContext';
import { colors } from '../../../constants/colors';
import { Redirect } from 'expo-router';

export default function MyPurchases() {
  const { user, isAuthenticated } = useAuth();
  const purchases = user?.purchaseHistory || [];

  //Como el AuthContext tiene el usuario ACTUALIZADO (pues nos encargamos de que sea actualizado tras cada cambio en su estado), no es necesario que
  //se haga ninguna petición a la API para traer el usuario actual.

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface, 
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  purchaseCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  purchaseDate: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 8,
  },
  purchaseSubitem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  itemTitle: {
    fontSize: 14,
    color: colors.onSurfaceContainer,
    flex: 1,
    marginRight: 12,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16a34a', 
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyMessage: {
    fontSize: 16,
    color: '#6b7280',
  },
});