import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EBEBEB',
    },
    searchHeader: {
        backgroundColor: '#FFE600',
        paddingHorizontal: 14,
        paddingBottom: 12,
        paddingTop: 4,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 14,
        height: 40,
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: colors.onSurface,
        paddingVertical: 0,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    initialTitle: {
        fontSize: 17,
        fontWeight: '500',
        color: colors.onSurface,
        marginTop: 12,
        marginBottom: 4,
    },
    initialSubtitle: {
        fontSize: 14,
        color: colors.surfaceContainerAlternative,
        textAlign: 'center',
    },
    errorText: {
        fontSize: 15,
        color: colors.surfaceContainerAlternative,
        textAlign: 'center',
    },
});