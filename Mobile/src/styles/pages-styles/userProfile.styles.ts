import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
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