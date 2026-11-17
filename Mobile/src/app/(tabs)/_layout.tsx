import { Tabs } from 'expo-router';
import HomeIcon from '../../../assets/Home.svg';
import CategoryIcon from '../../../assets/Category.svg';
import SearchIcon from '../../../assets/Search.svg';
import CartIcon from '../../../assets/Shopping-Cart.svg';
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
          fontWeight: '400',
        },
        headerShadowVisible: false,
      }}
    >
     <Tabs.Screen
        name="index"
        options={{
          title: 'Ultimos productos actualizados',
          tabBarIcon: ({ size }) => (
            <HomeIcon width={size} height={size}/>
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: 'Categorías',
          tabBarIcon: ({ size }) => (
            <CategoryIcon width={size} height={size}/>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Buscar',
          tabBarIcon: ({ size }) => (
            <SearchIcon width={size} height={size}/>
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Carrito',
          tabBarIcon: ({ size }) => (
            <CartIcon width={size} height={size}/>
          ),
        }}
      />
     <Tabs.Screen
        name="profile"
        options={{
          title: 'Mi Perfil',
          popToTopOnBlur: true,
          tabBarIcon: ({ size }) => (
            <ProfileIcon width={size} height={size}/>
          ),
        }}
      />
    </Tabs>
  );
}