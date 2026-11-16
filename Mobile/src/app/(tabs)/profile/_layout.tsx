import { Stack } from 'expo-router';
import {colors} from '../../../constants/colors';
import { useAuth } from '../../../context/AuthContext';

export default function ProfileStackLayout() {
  const { user } = useAuth();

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
      <Stack.Screen 
        name="index" 
        options={{ title: user.name ?? 'Mi Perfil' }} 
      />
      
      <Stack.Screen 
        name="login" 
        options={{ title: 'Login', headerShown: false }} 
      />

      <Stack.Screen 
        name="register" 
        options={{ title: 'Register', headerShown: false}} 
      />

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

