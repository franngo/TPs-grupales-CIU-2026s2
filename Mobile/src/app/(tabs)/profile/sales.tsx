import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAuth } from '../../../context/AuthContext';
import { colors } from '../../../constants/colors';
import { Redirect } from 'expo-router';

export default function Sales() {
  const { user, isAuthenticated } = useAuth();
  const sales = user?.salesHistory || [];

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface, 
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  saleCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  saleDetails: {
    flex: 1,
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.onSurfaceContainer,
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 16,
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