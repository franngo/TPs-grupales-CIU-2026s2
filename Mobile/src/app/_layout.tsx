import React from 'react';
import { Stack } from 'expo-router';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import BackendGuard from '../components/BackendGuard';

const RootLayout = () => {
  return (
    <BackendGuard>
      <AuthProvider>
        <CartProvider>
          <Stack screenOptions={{
            headerStyle: {
              backgroundColor: '#FFD700',
            },
            headerTintColor: '#333333',
            headerTitleStyle: {
              fontWeight: '400',
            },
            headerShadowVisible: false,
          }}
          >
            <Stack.Screen name="(tabs)"          options={{ headerShown: false, title: '' }}     />
            <Stack.Screen name="product/[id]"    options={{ headerShown: false }}     />
            <Stack.Screen name="purchase"        options={{ headerShown: false }}     />
            <Stack.Screen name="categories/[id]" options={{ headerShown: false }}     />
            <Stack.Screen name="liked"           options={{ title: 'Favoritos' }}     />
            <Stack.Screen name="sales"           options={{ title: 'Ventas' }}        />
            <Stack.Screen name="my-purchases"    options={{ title: 'Mis Compras' }}   />
            <Stack.Screen name="my-products"     options={{ title: 'Mis Productos' }} />
          </Stack>
        </CartProvider>
      </AuthProvider>
    </BackendGuard>
  );
};

export default RootLayout;
   