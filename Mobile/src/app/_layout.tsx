import { Stack } from "expo-router";

const RootLayout = () => {
  return (
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="product"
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
    
  );
};

export default RootLayout;

