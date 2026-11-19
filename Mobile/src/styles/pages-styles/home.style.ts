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
    yellowHeader: {
        backgroundColor: '#FFD700',
        paddingVertical: 12,
        paddingHorizontal: 16
    },
    headerText: {
        fontSize: 16,
        color: '#333'
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 8,
        marginTop: 8,
        marginBottom: 20,
    },
    pageBtn: {
        backgroundColor: '#3483FA',
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 6,
    },
    pageBtnDisabled: {
        backgroundColor: '#e0e0e0',
    },
    pageBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
    pageBtnTextDisabled: {
        color: '#999',
    },
    pageInfo: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
});