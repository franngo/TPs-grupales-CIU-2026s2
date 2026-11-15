<<<<<<< HEAD
import { Redirect, useRouter } from 'expo-router';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';

export default function UserProfile() {
  const router = useRouter();
  const user = { email: "emily.johnson@gmail.com", password: "emilyspass" }; //usuario temporalmente hardcodeado

  if(!user) {
    return <Redirect href="/(tabs)/profile/login"/>
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} >
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/liked")} style={styles.menuButton}>
            <Text style={styles.buttonText}>Liked</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/sales")} style={styles.menuButton}>
            <Text style={styles.buttonText}>Sales</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/my-purchases")} style={styles.menuButton}>
            <Text style={styles.buttonText}>Purchases</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/profile/my-products")} style={styles.menuButton}>
            <Text style={styles.buttonText}>My Products</Text>
          </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity onPress={() => console.log("Acá va la redirección a login y hacer un removeToken")} style={styles.logoutButton}>
        <Text style={styles.logoutText}> Logout </Text>
      </TouchableOpacity>
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface, 
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  menuButton: {
    backgroundColor: colors.surfaceContainer, 
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8, 
    marginVertical: 6, 
    alignItems: 'center', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonText: {
    fontSize: 16,
    color: colors.onSurfaceContainer,
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: colors.actionButton,
    margin: 16,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: colors.surfaceContainer,
    fontSize: 16,
    fontWeight: '600',
  },
});
=======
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
>>>>>>> develop
