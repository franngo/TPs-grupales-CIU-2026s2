import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    header: {
        backgroundColor: '#FFD700',
        padding: 15,
        paddingTop: 40,
        flexDirection: 'row',
        alignItems: 'center'
    },
    backBtn: {
        marginRight: 15
    },
    backIcon: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    headerTitle: {
        fontWeight: 'bold', fontSize: 18
    },
    content: {
        padding: 15
    },
    summaryCard: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 5
    },
    boldText: {
        fontWeight: 'bold',
        fontSize: 16
    },
    lightText: {
        color: '#666',
        fontSize: 14
    },
    formCard: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12
    },
    formTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 20
    },
    label: {
        fontSize: 12,
        color: '#666',
        marginBottom: 7
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 25,
        backgroundColor: '#fafafa'
    },
    inputError: {
        borderColor: '#dc2626'
    },
    errorText: {
        color: '#dc2626',
        fontSize: 12,
        marginBottom: 10,
        marginTop: -4
    },
    btnContainer: {
        marginTop: 10
    },
});