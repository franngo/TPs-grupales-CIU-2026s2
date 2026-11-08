import { Tabs } from 'expo-router';

import HomeIcon from '../../../assets/Home.svg'; // Asegúrate de que la ruta sea correcta
import CategoryIcon from '../../../assets/Categories.svg';
import SearchIcon from '../../../assets/Search.svg'; // Este archivo está en tu proyecto
import CartIcon from '../../../assets/Shopping-cart.svg'; // Este también
import ProfileIcon from '../../../assets/Profile.svg';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#3483FA',
        tabBarInactiveTintColor: '#999999',
        headerStyle: {
          backgroundColor: '#FFE600',
        },
        headerTintColor: '#333333',
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <HomeIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: 'Categorías',
          tabBarIcon: ({ color, size }) => (
            <CategoryIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Buscar',
          tabBarIcon: ({ color, size }) => (
            <SearchIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Carrito',
          tabBarIcon: ({ color, size }) => (
            <CartIcon width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Mi Perfil',
          tabBarIcon: ({ color, size }) => (
            <ProfileIcon width={size} height={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}