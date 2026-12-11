
import {
    StyleSheet,
} from "react-native";

export const calendarSelectedDate = {
    color: "#275640",
    textColor: "#FFFFFF"
};

const appStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFDD0"
    },

    heading: {
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        padding: 15,
        color: "#275640"
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        padding: 15,
        color: "#275640",
        textAlign: "center",
    },

    eventScroll: {
        flex: 1,
        minHeight: 0
    },

    eventList: {
        paddingHorizontal: 15,
        paddingBottom: 15
    },

    eventCard: {
        backgroundColor: "#FFFFFF",
        flex:1,
        padding: 15,
        borderRadius: 10,
        borderWidth: 4,
        borderColor: "#3c8665",
        paddingEnd:5,
    },

    eventContent: {
        paddingBottom: 10
    },

    titleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 2

    },

    eventTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#275640",
        textAlign:"center"
    },
    eventDates: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#275640",
        textAlign:"center"
    },

    eventMapButton: {
        alignItems: "center",
        paddingHorizontal: 8,
        paddingVertical: 5
    },

    eventMapText: {
        fontSize: 12,
        color: "#275640",
        marginTop: 4
    },


    eventDetail: {
        fontSize: 14,
        color: "#555555",
    },

    eventActions: {
        flexDirection: "row",
        justifyContent: "space-around",
        borderTopWidth: 1,
        borderTopColor: "#DDDDDD",
        paddingTop: 2
    },

    eventActionButton: {
        alignItems: "center",
        paddingHorizontal: 8,
        paddingVertical: 5
    },

    eventActionText: {
        fontSize: 12,
        color: "#275640",
        marginTop: 4
    },

    emptyText: {
        textAlign: "center",
        color: "#777777",
        marginTop: 20
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 10

    },
    todayButton: {
        alignSelf: "flex-end",
        backgroundColor: "#275640",
        paddingVertical: 8,
        paddingHorizontal: 20,
        marginTop: 10,
        marginRight: 15,
        borderRadius: 5
    },
    listButton: {
        alignSelf: "flex-start",
        backgroundColor: "#275640",
        paddingVertical: 8,
        paddingHorizontal: 20,
        marginTop: 10,
        marginRight: 15,
        borderRadius: 5
    },

    todayButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "bold"
    },

    createButton: {
        backgroundColor: "#275640",
        padding: 16,
        margin: 15,
        borderRadius: 10,
        alignItems: "center"
    },

    createButtonText: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold"
    },
    participantScroll: {
        flex: 1,
        minHeight: 0
    },

    participantList: {
        paddingHorizontal: 15,
        paddingBottom: 15
    },

    participantCard: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: "#154b23"
    },

    inviteCard: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: "#DC143C"
    },

    participantContent: {
        paddingBottom: 10
    },

    participantTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#275640"
    },

    participantDetail: {
        fontSize: 14,
        color: "#555555",
        marginTop: 4
    },

    participantActions: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#DDDDDD",
        paddingTop: 10
    },
   locationText: {
        fontSize: 14,
        color: "#555555",
        textAlign: "center",
        paddingHorizontal: 15,
        marginBottom: 15
    },

    mapContainer: {
        flex: 1,
        margin: 15,
        borderRadius: 10,
        overflow: "hidden",
        borderWidth: 2,
        borderColor: "#275640"
    },

    map: {
        flex: 1
    },
    statusText: {
        fontSize: 14,
        color: "#275640",
        fontWeight: "bold"
    },

    statusButton: {
        backgroundColor: "#275640",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 5
    },

    statusButtonText: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "bold"
    },
    addButton: {
        backgroundColor: "#275640",
        padding: 16,
        margin: 15,
        borderRadius: 10,
        alignItems: "center"
    },

    addButtonText: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold"
    },

    choreScroll: {
        flex: 1,
        minHeight: 0
    },
    choreList: {
        paddingHorizontal: 15,
        paddingBottom: 15
    },
    choreCard: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: "#154b23"
    },
    choreContent: {
        paddingBottom: 10
    },
    choreTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#275640"
    },
    choreDetail: {
        fontSize: 14,
        color: "#555555",
        marginTop: 4
    },
    completeButton: {
        alignSelf: "flex-start",
        backgroundColor: "#275640",
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 5
    },
    completeButtonText: {
        color: "#FFFFFF",
        fontWeight: "bold"
    },

    toggleButton: {
        alignSelf: "flex-start",
        backgroundColor: "#275640",
        paddingVertical: 8,
        paddingHorizontal: 15,
        marginHorizontal: 15,
        marginBottom: 15,
        borderRadius: 5
    },
    cancelX: {
        color: "#275640",
        backgroundColor:"transparent",
        verticalAlign:"middle"
    },

    toggleText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "bold"
    },

    expenseScroll: {
        flex: 1,
        minHeight: 0
    },

    expenseList: {
        paddingHorizontal: 15,
        paddingBottom: 15
    },

    expenseCard: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: "#154b23"
    },
    unpaidExpenseCard: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: "#DC143C"
    },

    expenseContent: {
        paddingBottom: 10
    },

    expenseTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#275640"
    },

    expenseDetail: {
        fontSize: 14,
        color: "#555555",
        marginTop: 4
    },
   CardScroll: {
        flex: 1,
        minHeight: 0
    },
    CardList: {
        paddingHorizontal: 15,
        paddingBottom: 15
    },
    Card: {
        backgroundColor: "#FFFFFF",
        flex:1,
        padding: 15,
        borderRadius: 10,
        borderWidth: 4,
        borderColor: "#3c8665",
        paddingEnd:5,
    },
    CardContent: {
        paddingBottom: 10
    },
    CardTitleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 2

    },
    CardTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#275640",
        textAlign:"center"
    },
    CardDates: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#275640",
        textAlign:"center"
    },
    CardDetail: {
        fontSize: 14,
        color: "#555555",
        marginTop: 4
    },
    CardActions: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#DDDDDD",
        paddingTop: 10
    },
        splashContainer: {
        flex: 1,
        backgroundColor: "#275640",
        justifyContent: "center",
        alignItems: "center"
    },
    splashImage: {
        width: "100%",
        height: "100%"
    },
        field: {
        marginBottom: 15
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: "bold",
        color: "white",
    },
    required: {
        color: "red",
        fontSize: 20,
        fontWeight: "bold",
        
    },
    input: {
        borderWidth: 1,
        borderColor: "#777",
        backgroundColor: "#dbe7f1",
        color:"black",
        borderRadius: 5,
        padding: 10,
        fontSize: 16,
        minHeight: 45
    },
    multiline: {
        minHeight: 100
    },
    error: {
        color: "red",
        marginTop: 5
    },
    button: {
        backgroundColor: "#333",
        padding: 12,
        borderRadius: 5,
        alignItems: "center"
    },
    buttonText: {
        color: "white",
        fontSize: 16
    },
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
        padding: 25
    },
    modalContent: {
        backgroundColor: "white",
        borderRadius: 10,
        padding: 15,
        maxHeight: "70%"
    },
    option: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd"
    },
        horizontalContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#dbe7f1",
        padding:5,

    },
    horizontalField: {
        flex: 1,
        minWidth: 0,
        marginRight: 1
    },
    horizontalValue: {
        flexShrink: 1
    },
    descriptionField: {
        flex: 2
        },
    amountField: {
        marginLeft:2,
        flex: 1
        },
    dateField: {
        flex: 1
        },
    date: {
        fontSize: 16,
        marginBottom: 1,
        flex: 1,
    },
    description: {
        fontSize: 16,
        flexWrap: "wrap",
        marginBottom: 1,
        flex: 2,
    },
    value: {
        fontSize: 16,
        marginBottom: 1,
        marginLeft:2,
        flex: 1,
    },
    deleteButton: {
    padding: 5,
    justifyContent: "center",
    alignItems: "center"
    }



});

export default appStyles;
