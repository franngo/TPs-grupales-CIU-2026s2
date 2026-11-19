import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        padding: 15
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333'
    },
    card: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        elevation: 1
    },
    row: {
        flexDirection: 'row',
        marginBottom: 15
    },
    image: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginRight: 15
    },
    info: {
        flex: 1
    },
    productTitle: {
        fontWeight: '600',
        fontSize: 14,
        color: '#333'
    },
    seller: {
        fontSize: 12,
        color: '#666',
        marginVertical: 4
    },
    deleteText: {
        fontSize: 12,
        color: '#3b82f6'
    },
    controlsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },
    quantityBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 4
    },
    qtyBtn: {
        paddingHorizontal: 12,
        paddingVertical: 4
    },
    qtyText: {
        fontSize: 16,
        color: '#3b82f6'
    },
    qtyValue: {
        paddingHorizontal: 12,
        fontSize: 14
    },
    price: {
        fontWeight: 'bold',
        fontSize: 16
    },
    shippingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10
    },
    shippingText: {
        color: '#666',
        fontSize: 14
    },
    shippingPrice: {
        fontWeight: 'bold',
        fontSize: 14
    }
});