import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EBEBEB',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    bannerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.surfaceContainer,
        borderRadius: 10,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 14,
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    bannerIcon: {
        width: 28,
        height: 28,
        tintColor: '#3483FA'
    },
    bannerTitle: {
        fontSize: 16,
        fontWeight: '400',
        color: colors.onSurface,
    },
    errorTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.onSurface,
        textAlign: 'center',
    },
});