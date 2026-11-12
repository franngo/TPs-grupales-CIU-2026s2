import { Stack } from 'expo-router';
import {colors} from '../../../constants/colors';

export default function ProfileStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary, // '#FFE600'
        },
        headerTintColor: colors.onSurfaceContainer, // '#000000'
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
        // headerBackTitleVisible: false, // Opcional: oculta el texto "Atrás" en iOS
      }}
    >
      {/* La pantalla principal del perfil (El menú con los 4 botones o la vista para loguearse) */}
      <Stack.Screen 
        name="index" 
        options={{ title: 'Mi Perfil', headerShown: false }} 
      />
      
      <Stack.Screen 
        name="login" 
        options={{ title: 'Login', headerShown: false }} 
      />

      <Stack.Screen 
        name="register" 
        options={{ title: 'Register', headerShown: false}} 
      />

      {/* Las 4 pantallas de listas con sus títulos exactos */}
      <Stack.Screen 
        name="liked" 
        options={{ title: 'Liked' }} 
      />
      <Stack.Screen 
        name="sales" 
        options={{ title: 'Sales' }} 
      />
      <Stack.Screen 
        name="my-purchases" 
        options={{ title: 'My Purchases' }} 
      />
      <Stack.Screen 
        name="my-products" 
        options={{ title: 'My products' }} 
      />
    </Stack>
  );
}

