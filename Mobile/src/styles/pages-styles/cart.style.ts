import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5' },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    title: {
        fontSize: 18,
        color: '#333',
        textAlign: 'center',
        marginBottom: 24,
        fontWeight: '500'
    },
    primaryBtn: {
        backgroundColor: '#3483FA',
        width: '100%',
        padding: 14,
        borderRadius: 6,
        alignItems: 'center'
    },
    primaryBtnText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16
    },
});