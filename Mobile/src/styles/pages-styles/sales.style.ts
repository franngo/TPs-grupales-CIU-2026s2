import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 24,
    },
    saleCard: {
        backgroundColor: '#ffffff',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    saleDetails: {
        flex: 1,
        marginRight: 12,
    },
    itemTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.onSurfaceContainer,
        marginBottom: 4,
    },
    itemSubtitle: {
        fontSize: 12,
        color: '#6b7280',
        marginTop: 2,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#16a34a',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },
    emptyMessage: {
        fontSize: 16,
        color: '#6b7280',
    },
});