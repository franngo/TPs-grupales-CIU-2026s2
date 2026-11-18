import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext"
import {CartProvider} from "../context/CartContext"
import { validateEnv } from '../services/config/env';
import { colors } from '../constants/colors'

const RootLayout = () => {
  const envStatus = useMemo(() => validateEnv(), []);

  if (!envStatus.success) {
    return (
      <View style={styles.errorContainer}>
        <View style={styles.errorCard}>
          <Text style={styles.badge}>ERROR DE CONEXIÓN</Text>
          <Text style={styles.title}>Sitio en mantenimiento</Text>
          <Text style={styles.description}>
            No hay acceso al backend en este momento. Verificá que el archivo{' '}
            <Text style={styles.code}>.env</Text> exista y contenga la variable{' '}
            <Text style={styles.code}>EXPO_PUBLIC_API_URL</Text>.
          </Text>
          <View style={styles.detailBox}>
            <Text style={styles.detailText}>{envStatus.errorMessage}</Text>
          </View>
        </View>
      </View>
    );
  }
  return (
    <AuthProvider>
      <CartProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="product/[id]" 
          options={{ headerShown: false }}
        />
         <Stack.Screen
          name="purchase"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          name="categories/[id]"
          options={{ headerShown: false }}
        />     
      </Stack>
      </CartProvider>
    </AuthProvider>
  );
};

export default RootLayout;

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorCard: {
    backgroundColor: colors.surfaceContainer,
    borderRadius: 12,
    padding: 24,
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  badge: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 8,
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: colors.onSurfaceContainer,
    lineHeight: 20,
    marginBottom: 16,
  },
  code: {
    fontWeight: 'bold',
    color: colors.onSurface,
  },
  detailBox: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 8,
    padding: 12,
  },
  detailText: {
    fontSize: 12,
    color: '#b91c1c',
  },
});