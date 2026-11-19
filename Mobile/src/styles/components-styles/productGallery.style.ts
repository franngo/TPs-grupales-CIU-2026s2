import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 15,
        alignItems: 'center'
    },
    mainImage: {
        width: 250,
        height: 250,
        resizeMode: 'contain',
        marginBottom: 15
    },
    thumbnailList: {
        flexDirection: 'row'
    },
    thumbnail: {
        width: 50,
        height: 50,
        borderWidth: 1,
        borderColor: '#eee',
        marginHorizontal: 5,
        borderRadius: 4
    },
    thumbnailActive: {
        borderColor: '#3b82f6',
        borderWidth: 2
    }
});