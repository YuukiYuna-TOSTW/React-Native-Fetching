import { StyleSheet } from "react-native";

export const getAgeColor = (age: number) => {
    if (age >= 50) return "green";
    if (age >= 40) return "yellow";
    if (age >= 30) return "blue";
    if (age >= 20) return "red";
    return "#fff";
};

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        backgroundColor: "#f4f7fb",
    },

    statusText: {
        marginTop: 12,
        fontSize: 16,
        color: "#1f2937",
        textAlign: "center",
        fontWeight: "600",
    },

    reloadWrap: {
        marginTop: 12,
        width: "100%",
        maxWidth: 220,
    },

    screen: {
        flex: 1,
        backgroundColor: "#f4f7fb",
    },

    listContent: {
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 20,
    },

    topButtonWrap: {
        paddingHorizontal: 16,
        paddingTop: 10,
        backgroundColor: "#f4f7fb",
    },

    card: {
        backgroundColor: "#fff",
        padding: 16,
        marginVertical: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },

    cardLabel: {
        fontSize: 14,
        color: "Black",
    },

    cardValue: {
        fontWeight: "700",
        color: "Black",
    },

    cardMeta: {
        marginTop: 6,
        fontSize: 13,
        color: "Black",
    },

});

export default styles;