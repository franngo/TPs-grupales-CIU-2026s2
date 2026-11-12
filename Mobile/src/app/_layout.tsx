import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext"

const RootLayout = () => {
  return (
    <AuthProvider>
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
          name="categories-id"
          options={{ headerShown: false }}
        />     
      </Stack>
    </AuthProvider>
  );
};

export default RootLayout;

