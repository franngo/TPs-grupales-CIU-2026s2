import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: colors.surfaceContainer,
        borderRadius: 16,
        padding: 24,
        elevation: 3,
    },
    title: {
        fontSize: 24,
        fontWeight: '500',
        textAlign: 'center',
        marginBottom: 20,
        color: colors.onSurface,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        color: colors.onSurface,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 10,
        padding: 12,
        fontSize: 14,
        color: colors.onSurface,
    },
    inputError: {
        borderColor: colors.error,
    },
    errorText: {
        color: colors.error,
        fontSize: 12,
        marginTop: 4,
    },
    globalError: {
        color: colors.error,
        marginBottom: 12,
        textAlign: 'center',
    },
    button: {
        backgroundColor: colors.info,
        borderRadius: 10,
        padding: 14,
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 16,
    },
    buttonText: {
        color: colors.surfaceContainer,
        fontSize: 16,
        fontWeight: '500',
    },
    bottomLink: {
        color: colors.info,
        textAlign: 'center',
        fontSize: 14,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingVertical: 20,
        backgroundColor: colors.surface,
    },
});