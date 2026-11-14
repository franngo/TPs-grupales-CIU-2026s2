import { Stack } from "expo-router";

const RootLayout = () => {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: "#FFE600" },
                headerTintColor: "#333333",
                headerTitleStyle: { fontWeight: "600" },
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen
                name="(tabs)"
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="product/[id]"
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="categories/[id]"
                options={{ title: "Categoría" }}
            />

            <Stack.Screen
                name="purchase"
                options={{ headerShown: false }}
            />
        </Stack>
    );
};

export default RootLayout;