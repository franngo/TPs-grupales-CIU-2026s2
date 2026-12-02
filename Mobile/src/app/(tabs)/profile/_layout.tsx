import { Stack } from 'expo-router';
import {colors} from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';

export default function ProfileStackLayout() {
  const { user } = useAuth();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.onSurfaceContainer,
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ title: user ? user.name : 'Mi Perfil' }} 
      />
      
      <Stack.Screen 
        name="login" 
        options={{ title: 'Iniciar sesión', headerShown: false }} 
      />

      <Stack.Screen 
        name="register" 
        options={{ title: 'Registrarse', headerShown: false}} 
      />

      {/*
      <Stack.Screen 
        name="liked" 
        options={{ title: 'Favoritos' }} 
      />
      <Stack.Screen 
        name="sales" 
        options={{ title: 'Ventas' }} 
      />
      <Stack.Screen 
        name="my-purchases" 
        options={{ title: 'Mis Compras' }} 
      />
      <Stack.Screen 
        name="my-products" 
        options={{ title: 'Mis Productos' }} 
      />
      */}
    </Stack>
  );
}

