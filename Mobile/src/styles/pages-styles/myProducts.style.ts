import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface
    },
    gridContainer: {
        padding: 12
    },
    row: {
        justifyContent: 'space-between'
    },
    card: {
        backgroundColor: colors.surfaceContainer,
        borderRadius: 8,
        width: '48%',
        marginBottom: 16,
        padding: 12
    },
    productImage: {
        width: '100%',
        height: 120,
        marginBottom: 8
    },
    title: {
        fontSize: 13,
        color: colors.onSurface,
        marginBottom: 4
    },
    price: {
        fontSize: 18,
        fontWeight: '300',
        color: colors.onSurfaceContainer
    }
});