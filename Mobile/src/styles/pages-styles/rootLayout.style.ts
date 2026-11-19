import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";

export const styles = StyleSheet.create({
    errorContainer: {
        flex: 1,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    errorCard: {
        backgroundColor: colors.surfaceContainer,
        borderRadius: 12,
        padding: 24,
        width: '100%',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    badge: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#dc2626',
        marginBottom: 8,
        letterSpacing: 0.8,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.onSurface,
        marginBottom: 12,
    },
    description: {
        fontSize: 14,
        color: colors.onSurfaceContainer,
        lineHeight: 20,
        marginBottom: 16,
    },
    code: {
        fontWeight: 'bold',
        color: colors.onSurface,
    },
    detailBox: {
        backgroundColor: '#fef2f2',
        borderWidth: 1,
        borderColor: '#fecaca',
        borderRadius: 8,
        padding: 12,
    },
    detailText: {
        fontSize: 12,
        color: '#b91c1c',
    },
    retryBtn: {
        marginTop: 18,
        backgroundColor: colors.info,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    retryBtnText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 15,
    },
});