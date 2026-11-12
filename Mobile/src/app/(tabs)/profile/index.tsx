import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { useNavigation } from "expo-router";
import { useAuth } from "../../../context/AuthContext";
import LoginScreen from "./login";
import UserMenuScreen from "./userMenu";

export default function ProfileScreen() {
    const { isAuthenticated, isLoading } = useAuth();
    const navigation = useNavigation();

    useEffect(() => {
        navigation.setOptions({
            headerShown: isAuthenticated,
            title: 'Mi Perfil',
        });
    }, [isAuthenticated, navigation]);

    if ( isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#2979ff" />
            </View>
        );
    }
    if (!isAuthenticated) {
        return <LoginScreen />;
    }
    
    return <UserMenuScreen />;
}