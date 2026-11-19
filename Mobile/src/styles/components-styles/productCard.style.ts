import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surfaceContainer,
        borderRadius: 10,
        width: '48%',
        marginBottom: 16,
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
        overflow: 'hidden',
    },
    cardPressed: {
        opacity: 0.92,
    },
    favoriteIcon: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: colors.onSurfaceContainer,
        borderRadius: 17.5,
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    starText: {
        fontSize: 14,
        color: colors.onSurfaceContainer,
    },
    activeStar: {
        color: colors.info,
    },
    productImage: {
        width: '100%',
        height: 130,
        borderBottomWidth: 1,
        borderBottomColor: '#ebebeb',
        backgroundColor: '#fff',
    },
    imagePlaceholder: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 12,
        color: '#999999',
    },
    productDetails: {
        padding: 12,
    },
    productTitle: {
        fontSize: 13,
        color: colors.onSurface,
        marginBottom: 4,
        height: 36,
    },
    productOwner: {
        fontSize: 11,
        color: colors.surfaceContainerAlternative,
        marginBottom: 8,
    },
    productPrice: {
        fontSize: 18,
        fontWeight: '300',
        color: colors.onSurfaceContainer,
        marginBottom: 2,
    },
    productInstallments: {
        fontSize: 11,
        color: colors.success,
    },
});