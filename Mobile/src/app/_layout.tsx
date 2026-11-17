import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext"
import {CartProvider} from "../context/CartContext"

const RootLayout = () => {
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