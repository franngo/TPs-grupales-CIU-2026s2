import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EBEBEB',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EBEBEB',
        padding: 16,
    },
    listContent: {
        padding: 16,
        gap: 12,
    },
    row: {
        justifyContent: 'space-between',
        gap: 12,
    },
    card: {
        flex: 1,
        maxWidth: '48.5%',
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingVertical: 20,
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    cardPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    iconWrapper: {
        marginBottom: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    categoryIcon: {
        width: 40,
        height: 40,
        tintColor: '#3483FA',
    },
    categoryName: {
        fontSize: 14,
        fontWeight: '400',
        color: '#333333',
        textAlign: 'center',
        textTransform: 'capitalize',
    },
    errorText: {
        fontSize: 15,
        color: '#666666',
        textAlign: 'center',
    },
});