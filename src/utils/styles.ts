import { StyleSheet } from "react-native";

const appStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#E5F8EF",
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#006A4E",
        marginBottom: 15,
        textAlign: "center",
    },
    toggleContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 10,
    },
    toggleButton: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 12,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 15,
        marginVertical: 15,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    statsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
    },
    statBox: {
        flex: 1,
        backgroundColor: "#BFFFE0",
        marginHorizontal: 5,
        padding: 12,
        borderRadius: 12,
        alignItems: "center",
    },
    statLabel: {
        fontSize: 12,
        color: "#006A4E",
        marginBottom: 5,
    },
    statValue: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#006A4E",
    },
    loadingText: {
        fontSize: 18,
        color: "#006A4E",
        textAlign: "center",
        marginTop: 50,
    },
});

export default appStyles;