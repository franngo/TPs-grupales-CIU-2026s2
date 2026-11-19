import { StyleSheet } from 'react-native';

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
        marginRight: 15,
        paddingHorizontal: 10
    },
    backIcon: {
        fontSize: 22,
        fontWeight: 'bold'
    },
    headerTitle: {
        fontWeight: '400',
        fontSize: 16,
        flex: 1,
        color: '#333'
    },
    scrollPadding: {
        paddingBottom: 40
    },
    whiteCard: {
        backgroundColor: 'white',
        padding: 16,
        marginBottom: 10
    },
    title: {
        fontSize: 16,
        fontWeight: '400',
        color: '#333'
    },
    seller: {
        fontSize: 12,
        color: '#999',
        marginBottom: 15
    },
    price: {
        fontSize: 24,
        fontWeight: '400',
        marginTop: 10
    },
    installments: {
        color: '#00a650',
        fontSize: 12,
        marginTop: 4
    },
    shipping: {
        color: '#333',
        fontSize: 12,
        marginTop: 4
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        padding: 12,
        marginTop: 15
    },
    amountText: {
        marginRight: 10,
        color: '#333'
    },
    amountControls: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'flex-end'
    },
    qtyBtn: {
        paddingHorizontal: 15,
        paddingVertical: 5,
        backgroundColor: '#ddd',
        borderRadius: 6
    },
    qtyValue: {
        marginHorizontal: 15,
        fontWeight: 'bold'
    },
    actionContainer: {
        marginTop: 15
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333'
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },
    gridItem: {
        width: '50%',
        marginBottom: 10,
        paddingRight: 10
    },
    charKey: {
        fontWeight: 'bold',
        color: '#333',
        fontSize: 13
    },
    charValue: {
        fontWeight: 'normal',
        color: '#666',
        fontSize: 13
    },
    descriptionText: {
        color: '#444',
        lineHeight: 20
    },
    relatedGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between'
    },
    relatedCard: {
        width: '48%',
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 8,
        padding: 10,
        marginBottom: 15
    },
    relatedImg: {
        width: '100%',
        height: 80,
        resizeMode: 'contain',
        marginBottom: 10
    },
    relatedTitle: {
        fontSize: 12,
        color: '#333',
        fontWeight: 'bold'
    },
    relatedSeller: {
        fontSize: 10,
        color: '#999',
        marginBottom: 5
    },
    relatedPrice: {
        fontSize: 14,
        color: '#333'
    },
    relatedInstallments: {
        fontSize: 10,
        color: '#00a650'
    },
    askBox: {
        borderWidth: 1,
        borderColor: '#e5e5e5',
        borderRadius: 8,
        padding: 15,
        marginBottom: 20
    },
    askInput: {
        color: '#333',
        marginBottom: 10,
        minHeight: 40,
        textAlignVertical: 'top' },
    askBtn: {
        backgroundColor: '#3b82f6',
        alignSelf: 'flex-end',
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 8
    },
    askBtnText: {
        color: 'white',
        fontWeight: 'bold'
    },
    noQuestions: {
        color: '#999',
        textAlign: 'center',
        marginTop: 10
    },
    questionItem: {
        marginBottom: 15
    },
    qText: {
        color: '#333',
        fontWeight: '500',
        fontSize: 14
    },
    answerBox: {
        flexDirection: 'row',
        marginTop: 5,
        paddingLeft: 10
    },
    answerIcon: {
        color: '#999',
        marginRight: 5,
        fontSize: 14
    },
    aText: {
        color: '#666',
        flex: 1,
        fontSize: 13
    },
    replyBox: {
        flexDirection: 'row',
        marginTop: 5,
        paddingLeft: 10,
        alignItems: 'center'
    },
    replyInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 4,
        paddingHorizontal: 10,
        height: 35,
        fontSize: 13
    },
    replyBtn: {
        backgroundColor: '#3b82f6',
        paddingHorizontal: 15,
        height: 35,
        justifyContent: 'center',
        borderRadius: 4,
        marginLeft: 10
    },
    replyBtnText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12
    },
});