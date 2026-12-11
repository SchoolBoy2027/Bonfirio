/**
 * File: ExpensesScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages expenses for a selected event
 * or expenses associated with the current user.
 *
 * Features:
 * - Uses StateMachine for Mine, Event, and Organizer views.
 * - Supports optional event_id.
 * - Displays event-specific or user-specific expenses.
 * - Limits My Expenses to events within the next 30 days.
 * - Adds, updates, and deletes expenses.
 * - Allows participants to add expenses.
 * - Derives paid status from user_id.
 * - Filters event expenses by All or Last 30 Days.
 * - Sorts expenses by event and expense date.
 * - Uses Firebase integration.
 *
 * Database:
 * ExpenseAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";

import {
    Alert,
    Pressable,
    Text,
    View,
    ScrollView
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import CardDeck from "@/components/lib/CardDeck";
import DateUtils from "@/components/lib/DateUtils";
import StateMachine, { AppState } from "@/components/lib/StateMachine";

import ExpenseForm from "@/components/Expense/Manage/ExpenseForm";
import ExpenseList from "@/components/Expense/Output/ExpenseList";

import EventsAPI from "../API/EventsAPI";
import ExpenseAPI from "../API/ExpenseAPI";

import appStyles from "@/constants/appStyles";

import type {
    EventExpenseRecord,
    EventRecord
} from "@/model/dbSchema";

/**
 * ExpensesScreenProps
 *
 * Defines the navigation properties supplied to
 * ExpensesScreen through the application navigator.
 */
type ExpensesScreenProps =
    NativeStackScreenProps<RootStackParamList, "ExpensesScreen">;

/**
 * ExpensesScreen
 *
 * Displays event expenses when an event identifier
 * is provided. Otherwise, displays expenses associated
 * with the current user across all events.
 *
 * Supports expense creation, modification, deletion,
 * payment status, filtering, and sorting.
 *
 * @param props Navigation screen properties.
 * @returns React Native expenses screen component.
 */
const ExpensesScreen = ({ route }: ExpensesScreenProps) => {
    const { event_id, event_name, user_id, isOrganizer } = route.params;

    const appState = StateMachine.getState(user_id, event_id, isOrganizer);
    const hasEvent = appState !== AppState.Mine;

    const [expenses, setExpenses] =
        useState<EventExpenseRecord[]>([]);

    const [events, setEvents] =
        useState<EventRecord[]>([]);

    const [organizerId, setOrganizerId] =
        useState<string>("");

    const [showAll, setShowAll] =
        useState<boolean>(false);

    const [paymentFilter, setPaymentFilter] =
        useState<"All" | "Paid" | "Unpaid">("Unpaid");

    const [showForm, setShowForm] =
        useState<boolean>(false);

    const [selectedExpense, setSelectedExpense] =
        useState<EventExpenseRecord | undefined>(undefined);


    /**
     * Reloads expense records when the selected event
     * or current user changes.
     */
    useEffect(() => {
        loadExpenses();
    }, [event_id, user_id, appState]);

    /**
     * loadExpenses
     *
     * Loads expense records using the current navigation
     * context.
     *
     * When event_id is provided, retrieves all expenses
     * associated with the selected event.
     *
     * When event_id is omitted or set to "None", retrieves
     * expenses associated with the current user across
     * events occurring within the next 30 days.
     *
     * Uses Firebase through ExpenseAPI.
     *
     * @returns Promise<void>
     */
    const loadExpenses = async (): Promise<void> => {
        let expenseData: EventExpenseRecord[] = [];
        let eventData: EventRecord[] = [];
        let event: EventRecord | null = null;

        try {
            if (hasEvent && event_id) {
                event = await EventsAPI.getEvent(event_id);

                if (event) {
                    eventData = [event];

                    expenseData =
                        await ExpenseAPI.getExpenses(
                            event.organizer_id,
                            event_id
                        );
                }
            }
            else if (user_id) {
                const today = DateUtils.stringToDate(DateUtils.currentDate());
                const endDate = DateUtils.copyDate(today);
                endDate.setDate(endDate.getDate() + 30);
                endDate.setHours(23, 59, 59, 999);

                const allEvents = await EventsAPI.getEvents();
                eventData = allEvents.filter((record) => {
                    return record.end_date >= today &&
                        record.start_date <= endDate;
                });

                const userExpenses = await ExpenseAPI.getUserExpenses(user_id);
                expenseData = userExpenses.filter((expense) => {
                    return eventData.some((record) => {
                        return record.event_id === expense.event_id;
                    });
                });
            }

            setOrganizerId(event?.organizer_id ?? "");
            setEvents(eventData);
            setExpenses(expenseData);

            console.log("Current User:", user_id);
            console.log("Event ID:", event_id);
            console.log("Organizer ID:", event?.organizer_id);
            console.log("Expenses Loaded:", expenseData.length);
        }
        catch (error) {
            console.error("Error loading expenses:", error);

            Alert.alert(
                "Error",
                "Unable to load expenses."
            );
        }
    };

    /**
     * getEventName
     *
     * Retrieves the event name associated with an event
     * identifier from the loaded event records.
     *
     * Returns the event identifier when the corresponding
     * event record cannot be located.
     *
     * @param eventId Event identifier.
     * @returns Event name or event identifier.
     */
    const getEventName = (eventId: string): string => {
        const event = events.find((record) => {
            return record.event_id === eventId;
        });

        return event?.title ?? eventId;
    };

    /**
     * Calculates the earliest expense date displayed
     * when the Last 30 Days filter is selected.
     */
    const cutoffDate =
        DateUtils.stringToDate(DateUtils.currentDate());

    cutoffDate.setDate(cutoffDate.getDate() - 30);

    /**
     * filteredExpenses
     *
     * Filters expense records according to the selected
     * date filter.
     *
     * The date filter applies only when displaying
     * expenses for a selected event.
     *
     * User-specific expenses are restricted by event dates
     * during loading, not by expense date.
     */
    const filteredExpenses = expenses.filter((expense) => {
        let includeExpense = true;

        if (hasEvent && !showAll) {
            if (
                !expense.expense_date ||
                expense.expense_date < cutoffDate
            ) {
                includeExpense = false;
            }
        }
        if (paymentFilter === "Paid" && !expense.user_id) {
            includeExpense = false;
        }
        else if (paymentFilter === "Unpaid" && expense.user_id) {
            includeExpense = false;
        }
        return includeExpense;
    });

    /**
     * sortedExpenses
     *
     * Sorts expense records by event name and expense
     * date when displaying user-specific expenses.
     *
     * Event-specific expenses are sorted by expense
     * date only.
     *
     * Expense dates are sorted in descending order.
     */
    const sortedExpenses = [...filteredExpenses].sort((a, b) => {
        let result = 0;

        if (!hasEvent) {
            const firstEventName = getEventName(a.event_id);
            const secondEventName = getEventName(b.event_id);

            result = firstEventName.localeCompare(secondEventName);

            if (result === 0) {
                result = a.event_id.localeCompare(b.event_id);
            }
        }

        if (result === 0) {
            if (a.expense_date > b.expense_date) {
                result = -1;
            }
            else if (a.expense_date < b.expense_date) {
                result = 1;
            }
        }

        return result;
    });

    /**
     * getExpense
     *
     * Retrieves an expense record from the currently
     * loaded expense records using its identifier.
     *
     * @param expenseId Expense record identifier.
     * @returns Matching expense record or undefined.
     */
    const getExpense = (
        expenseId: string
    ): EventExpenseRecord | undefined => {
        const expense = expenses.find((record) => {
            return record.id === expenseId;
        });

        return expense;
    };

    /**
     * handleExpensePress
     *
     * Retrieves the selected expense record and opens
     * ExpenseForm for modification.
     *
     * @param expenseId Expense record identifier.
     * @returns void
     */
    const handleExpensePress = (expenseId: string): void => {
        const expense = getExpense(expenseId);

        if (expense) {
            setSelectedExpense(expense);
            setShowForm(true);
        }
    };

    /**
     * handleAddExpense
     *
     * Opens ExpenseForm for creating a new expense.
     *
     * When an event is selected, the event identifier
     * and organizer identifier are used to initialize
     * the expense form.
     *
     * Expense creation does not require the current
     * user to be the event organizer.
     *
     * @returns void
     */
    const handleAddExpense = (): void => {
        if (hasEvent && organizerId) {
            setSelectedExpense(undefined);
            setShowForm(true);
        }
        else {
            Alert.alert(
                "Error",
                "Unable to identify the event organizer."
            );
        }
    };

    /**
     * handleCancel
     *
     * Closes ExpenseForm, clears the selected expense,
     * and returns to the expense list.
     *
     * @returns void
     */
    const handleCancel = (): void => {
        setSelectedExpense(undefined);
        setShowForm(false);
    };

    /**
     * Cycles through the available payment filters.
     *
     * @returns void
     */
    const handleTogglePaymentFilter = (): void => {
        switch (paymentFilter) {
            case "Unpaid":
                setPaymentFilter("Paid");
                break;

            case "Paid":
                setPaymentFilter("All");
                break;

            case "All":
                setPaymentFilter("Unpaid");
                break;
        }
    };

    /**
     * handleSubmit
     *
     * Creates or updates an expense record using
     * validated values supplied by ExpenseForm.
     *
     * Converts numeric and date values to their
     * corresponding database field types.
     *
     * Existing records retain their original organizer,
     * and event identifiers.
     *
     * Payment status follows the selected payer.
     *
     * Uses Firebase through ExpenseAPI.
     *
     * @param values Validated expense form values.
     * @returns Promise<void>
     */
    const handleSubmit = async (
        values: Record<string, string>
    ): Promise<void> => {
        const expenseValues =
        {
            user_id: values.user_id ?? selectedExpense?.user_id ?? "",
            assigned_to_user_id: values.user_id ?? selectedExpense?.assigned_to_user_id ?? "",
            title: values.title,
            description: values.description || null,
            amount: Number(values.amount),
            split_type: Number(values.split_type),
            expense_date:
                DateUtils.stringToDate(values.expense_date)
        };

        try {
            if (selectedExpense) {
                await ExpenseAPI.updateExpense(
                    selectedExpense.organizer_id,
                    selectedExpense.event_id,
                    selectedExpense.id,
                    expenseValues
                );

                await loadExpenses();
            }
            else if (hasEvent && event_id && organizerId) {
                const newExpenseValues =
                {
                    organizer_id: organizerId,
                    event_id: event_id,
                    ...expenseValues
                };

                await ExpenseAPI.createExpense(
                    newExpenseValues
                );

                await loadExpenses();
            }
            else {
                throw new Error("An event must be selected.");
            }

            handleCancel();
        }
        catch (error) {
            console.error("Error saving expense:", error);

            Alert.alert(
                "Error",
                "Unable to save expense."
            );
        }
    };

    /**
     * Updates the payment status of an expense.
     *
     * Automatically assigns an unassigned expense to
     * the current user when marked paid.
     *
     * Clearing payment status retains the assignment.
     *
     * @param expenseId Expense record identifier.
     * @param paid Requested payment status.
     * @returns Promise<void>
     */
    const handlePaid = async (
        expenseId: string,
        paid: boolean
    ): Promise<void> => {
        const expense = getExpense(expenseId);

        let paidUserId = "";

        if (paid) {
            paidUserId = user_id ?? "";
        }

        try {
            if (paid && !paidUserId) {
                throw new Error("Current user is not identified.");
            }

            if (expense) {
                let assignedUserId =
                    expense.assigned_to_user_id ?? null;

                if (paid && !assignedUserId) {
                    assignedUserId = paidUserId;
                }

                await ExpenseAPI.updateExpense(
                    expense.organizer_id,
                    expense.event_id,
                    expense.id,
                    {
                        user_id: paidUserId,
                        assigned_to_user_id: assignedUserId
                    }
                );

                await loadExpenses();
            }
        }
        catch (error) {
            console.error("Error updating payment status:", error);

            Alert.alert(
                "Error",
                "Unable to update payment status."
            );
        }
    };
    /**
     * handleDelete
     *
     * Deletes an expense record using its organizer,
     * event, and expense identifiers.
     *
     * Deletes the record through ExpenseAPI.
     *
     * Refreshes the expense list following a successful
     * database deletion and closes ExpenseForm.
     *
     * @param expenseId Expense record identifier.
     * @returns Promise<void>
     */
    const handleDelete = async (
        expenseId: string
    ): Promise<void> => {
        const expense = getExpense(expenseId);

        try {
            if (expense) {
                await ExpenseAPI.deleteExpense(
                    expense.organizer_id,
                    expense.event_id,
                    expense.id
                );

                await loadExpenses();

                handleCancel();
            }
        }
        catch (error) {
            console.error("Error deleting expense:", error);

            Alert.alert(
                "Error",
                "Unable to delete expense."
            );
        }
    };

    /**
     * handleToggleFilter
     *
     * Toggles the expense date filter between all
     * expenses and expenses from the last 30 days.
     *
     * Applies only to the event-specific expense view.
     *
     * @returns void
     */
    const handleToggleFilter = (): void => {
        setShowAll(!showAll);
    };

    /**
     * cards
     *
     * Converts the filtered and sorted expense records
     * into card items using ExpenseList.
     *
     * Supplies callbacks for expense modification,
     * payment status, and deletion.
     */
    const cards = ExpenseList(
        {
            expenses: sortedExpenses,
            onCardPress: handleExpensePress,
            onPaid: handlePaid,
            onDelete: handleDelete
        });

    /**
     * Initializes screen titles, empty-list messages,
     * and expense form identifiers according to the
     * current navigation context.
     */
    let screenTitle = "My Expenses";
    let formOrganizerId = organizerId;
    let formEventId = event_id ?? "";
    let emptyMessage = "Please wait, we're looking this up....Got Visa?";

    if (hasEvent) {
        screenTitle = `Expenses for ${event_name}`;
    }

    /**
     * Uses the existing expense identifiers when
     * modifying an expense record.
     *
     * Required when editing an expense from the
     * user-specific view across multiple events.
     */
    if (selectedExpense) {
        formOrganizerId = selectedExpense.organizer_id;
        formEventId = selectedExpense.event_id;
    }

    // TODO: Display event names as group headings
    // in the user-specific expense list.

    // TODO: Implement permissions for updating and
    // deleting expenses without restricting expense creation.

    // TODO: Implement shared expense allocation.

    return (
        <View style={appStyles.container}>

            <Text style={appStyles.sectionTitle}>
                {screenTitle}
            </Text>

            {showForm && (
                <View>

                    <ExpenseForm
                        organizer_id={formOrganizerId}
                        event_id={formEventId}
                        user_id={user_id ?? ""}
                        expense={selectedExpense}
                        onSubmit={handleSubmit}
                        onDelete={handleDelete}
                    />

                    <Pressable
                        style={appStyles.toggleButton}
                        onPress={handleCancel}
                    >
                        <Text style={appStyles.toggleText}>
                            Cancel
                        </Text>
                    </Pressable>

                </View>
            )}

            {!showForm && (
                <>
                    <View style={appStyles.buttonRow}>
                        {hasEvent && (
                            <Pressable
                                style={appStyles.toggleButton}
                                onPress={handleToggleFilter}
                            >
                                <Text style={appStyles.toggleText}>
                                    {showAll ? "All" : "Last 30 Days"}
                                </Text>
                            </Pressable>
                        )}
                        <Pressable
                            style={appStyles.toggleButton}
                            onPress={handleTogglePaymentFilter}
                        >
                            <Text style={appStyles.toggleText}>
                                {paymentFilter}
                            </Text>
                        </Pressable>
                    </View>
                    {cards.length > 0 && (
                        <CardDeck
                            cards={cards}
                            listStyle={true}
                        />
                    )}

                    {cards.length === 0 && (
                        <Text style={appStyles.emptyText}>
                            {emptyMessage}
                        </Text>
                    )}

                    {hasEvent && (
                        <Pressable
                            style={appStyles.addButton}
                            onPress={handleAddExpense}
                        >
                            <Text style={appStyles.addButtonText}>
                                + Add Expense
                            </Text>
                        </Pressable>
                    )}
                </>
            )}

        </View>
    );
};

export default ExpensesScreen;