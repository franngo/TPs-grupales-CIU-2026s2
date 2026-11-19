import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    summaryContainer: {
        backgroundColor: 'white',
        padding: 20,
        borderTopWidth: 1,
        borderColor: '#ddd'
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10
    },
    summaryRowTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20
    },
    summaryText: {
        color: '#666',
        fontSize: 14
    },
    totalText: {
        fontWeight: 'bold',
        fontSize: 18
    },
    totalAmount: {
        fontWeight: 'bold',
        fontSize: 18
    },
});