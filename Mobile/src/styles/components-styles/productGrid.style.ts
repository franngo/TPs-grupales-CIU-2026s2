import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export const styles = StyleSheet.create({
    gridContainer: {
        padding: 12,
    },
    row: {
        justifyContent: 'space-between',
    },
    emptyWrapper: {
        flex: 1,
    },
    emptyHeader: {
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 15,
        color: colors.surfaceContainerAlternative,
        textAlign: 'center',
    },
});