import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    topSection: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    image: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginRight: 16,
    },
    info: {
        flex: 1,
    },
    productTitle: {
        fontWeight: '400',
        fontSize: 14,
        color: '#333',
    },
    seller: {
        fontSize: 12,
        color: '#888',
        marginVertical: 2,
    },
    deleteText: {
        fontSize: 12,
        color: '#3b82f6',
        marginBottom: 12,
    },
    controlsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e5e5e5',
        borderRadius: 4,
    },
    qtyBtn: {
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    qtyText: {
        fontSize: 16,
        color: '#3b82f6',
    },
    qtyTextDisabled: {
        color: '#ccc',
    },
    qtyValue: {
        paddingHorizontal: 8,
        fontSize: 14,
        color: '#333',
    },
    price: {
        fontWeight: '500',
        fontSize: 16,
        color: '#333',
    },
    separator: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 8,
    },
    shippingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 4,
    },
    shippingText: {
        fontWeight: '600',
        color: '#333',
        fontSize: 14,
    },
    shippingPrice: {
        fontWeight: '500',
        fontSize: 14,
        color: '#333',
    },
});