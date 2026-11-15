import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../../context/AuthContext";

export default function UserMenuScreen() {
    const { logoutContext } = useAuth();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.userHeader}>
                <Text style={styles.userName}>[UserName]</Text>
            </View>
            <View style={styles.menuContainer}>
                <TouchableOpacity style={styles.menuButton} onPress={() => router.push('/profile/liked')}>
                    <Text style={styles.menuButtonText}>Liked</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuButton} onPress={() => router.push('/profile/sales')}>
                    <Text style={styles.menuButtonText}>Sales</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuButton} onPress={() => router.push('/profile/my-purchases')}>
                    <Text style={styles.menuButtonText}>Purchases</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuButton} onPress={() => router.push('/profile/my-products')}>
                    <Text style={styles.menuButtonText}>My products</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.logoutButton} onPress={logoutContext}>
                <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
        justifyContent: 'space-between',
    },
    userHeader: {
        backgroundColor: '#FFE600',
        padding: 20,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    menuContainer: {
        flex: 1,
        gap: 12,
    },
    menuButton: {
        backgroundColor: '#fff',
        padding: 18,
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    menuButtonText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    logoutButton: {
        backgroundColor: '#2979ff',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    logoutButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});