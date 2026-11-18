import React from 'react';
import { Stack } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import BackendGuard from '../components/BackendGuard';

const RootLayout = () => {
  return (
    <BackendGuard>
      <AuthProvider>
        <CartProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="product/[id]" options={{ headerShown: false }} />
            <Stack.Screen name="purchase" options={{ headerShown: false }} />
            <Stack.Screen name="categories/[id]" options={{ headerShown: false }} />
          </Stack>
        </CartProvider>
      </AuthProvider>
    </BackendGuard>
  );
};

export default RootLayout;
   