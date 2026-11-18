import { Redirect, useRouter } from 'expo-router';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../../../constants/colors';
import { useAuth } from '../../../context/AuthContext';

export default function UserProfile() {
  const router = useRouter();
  const { isAuthenticated, isLoading, logoutContext } = useAuth();

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if(!isAuthenticated) {
    return <Redirect href="/(tabs)/profile/login"/>
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} >
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/liked")} style={styles.menuButton}>
            <Text style={styles.buttonText}>Favoritos</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/sales")} style={styles.menuButton}>
            <Text style={styles.buttonText}>Ventas</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/my-purchases")} style={styles.menuButton}>
            <Text style={styles.buttonText}>Mis Compras</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/my-products")} style={styles.menuButton}>
            <Text style={styles.buttonText}>Mis Productos</Text>
          </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity onPress={() => logoutContext()} style={styles.logoutButton}>
        <Text style={styles.logoutText}> Cerrar Sesión </Text>
      </TouchableOpacity>
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface, 
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  menuButton: {
    backgroundColor: colors.surfaceContainer, 
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8, 
    marginVertical: 6, 
    alignItems: 'center', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonText: {
    fontSize: 16,
    color: colors.onSurfaceContainer,
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: colors.actionButton,
    margin: 16,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: colors.surfaceContainer,
    fontSize: 16,
    fontWeight: '600',
  },
});
