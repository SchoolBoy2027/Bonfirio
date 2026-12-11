
/**
 * File: CardDeckStyle.ts
 * Purpose: Defines the styles used by the reusable CardDeck component.
 *
 * Description:
 * Contains React Native StyleSheet definitions for card layout,
 * grid and list displays, pagination controls, and card spacing.
 *
 * Usage:
 * import styles from "../../constants/CardDeckStyle";
 */

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 5,
        backgroundColor: "#FFFDD0",
        alignItems: "center",
    },

    pagination: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 1,
        backgroundColor: "transparent"
    },

    paginationButton: {
        backgroundColor: "light-blue",
        borderColor: "white",
        borderWidth: 1,
        borderRadius: 10,
        paddingVertical: 1,
        paddingHorizontal: 1
    },

    paginationButtonText: {
        color: "white",
        fontSize: 16,
        textAlign: "center"
    },

    pageText: {
        color: "white",
        fontSize: 16
    },

    cardGrid: {
        paddingBottom: 10
    },

    cardRow: {
        flexDirection: "row",
        gap: 5,
        marginBottom: 5,
        padding:5,
    },

    card: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "transparent",
        borderRadius: 5,
        padding: 1,
        elevation:0
    },

    listCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        shadowOpacity: 0,
        elevation: 0,
        padding:5,
    }

   
});

export default styles;
