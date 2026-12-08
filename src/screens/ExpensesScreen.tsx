/**
 * File: ExpensesScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages expenses for a selected event
 * or expenses associated with the current user.
 *
 * Features:
 * - Supports optional event_id.
 * - Displays event-specific or user-specific expenses.
 * - Adds, updates, and deletes expenses.
 * - Allows participants to add expenses.
 * - Derives paid status from user_id.
 * - Filters event expenses by All or Last 30 Days.
 * - Sorts expenses by event and expense date.
 * - Supports test data and Firebase integration.
 *
 * Database:
 * ExpenseAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";

import {
    Alert,
    Pressable,
    Text,
    View
} from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import CardDeck from "@/components/lib/CardDeck";
import DateUtils from "@/components/lib/DateUtils";

import ExpenseForm from "@/components/Expense/Manage/ExpenseForm";
import ExpenseList from "@/components/Expense/Output/ExpenseList";

import EventsAPI from "../API/EventsAPI";
import ExpenseAPI from "../API/ExpenseAPI";

import appStyles from "@/constants/appStyles";

import {
    testEventExpenses,
    testEvents
} from "@/data/testData";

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

// Set to false when connecting to the database.
const useTestData: boolean = false;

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
    const { event_id, event_name, user_id } = route.params;

    const hasEvent = Boolean(
        event_id && event_id !== "None"
    );

    const [expenses, setExpenses] =
        useState<EventExpenseRecord[]>([]);

    const [events, setEvents] =
        useState<EventRecord[]>([]);

    const [organizerId, setOrganizerId] =
        useState<string>("");

    const [showAll, setShowAll] =
        useState<boolean>(false);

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
    }, [event_id, user_id]);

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
     * all events.
     *
     * Supports both local test data and Firebase.
     *
     * @returns Promise<void>
     */
    const loadExpenses = async (): Promise<void> => {
        let expenseData: EventExpenseRecord[] = [];
        let eventData: EventRecord[] = [];
        let event: EventRecord | null = null;

        try {
            if (useTestData) {
                eventData = testEvents;

                if (hasEvent) {
                    event = testEvents.find((record) => {
                        return record.event_id === event_id;
                    }) ?? null;

                    if (event) {
                        const eventOrganizerId =
                            event.organizer_id;

                        expenseData = testEventExpenses.filter(
                            (expense) => {
                                return (
                                    expense.event_id === event_id &&
                                    expense.organizer_id ===
                                    eventOrganizerId
                                );
                            }
                        );
                    }
                }
                else if (user_id) {
                    expenseData = testEventExpenses.filter(
                        (expense) => {
                            return expense.user_id === user_id;
                        }
                    );
                }
            }
            else {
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
                    eventData = await EventsAPI.getEvents();

                    expenseData =
                        await ExpenseAPI.getUserExpenses(user_id);
                }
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
     * User-specific expenses are not date restricted.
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
        else if (!hasEvent) {
            // TODO: Display a list of events in which
            // the current user is participating or organizing.
            //
            // TODO: Allow the user to select an event
            // and initialize ExpenseForm using the selected
            // event_id and organizer_id.

            Alert.alert(
                "Select Event",
                "Event selection will be available in a future update."
            );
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
     * handleSubmit
     *
     * Creates or updates an expense record using
     * validated values supplied by ExpenseForm.
     *
     * Converts numeric and date values to their
     * corresponding database field types.
     *
     * Existing records retain their original organizer,
     * event, and user identifiers.
     *
     * New expense records are initialized as unpaid.
     *
     * Supports both local test data and Firebase.
     *
     * @param values Validated expense form values.
     * @returns Promise<void>
     */
    const handleSubmit = async (
        values: Record<string, string>
    ): Promise<void> => {
        const expenseValues =
        {
            title: values.title,
            description: values.description || null,
            amount: Number(values.amount),
            split_type: Number(values.split_type),
            expense_date:
                DateUtils.stringToDate(values.expense_date)
        };

        try {
            if (selectedExpense) {
                if (useTestData) {
                    const updatedExpense: EventExpenseRecord =
                    {
                        ...selectedExpense,
                        ...expenseValues
                    };

                    setExpenses((previousExpenses) => {
                        return previousExpenses.map((expense) => {
                            let record = expense;

                            if (expense.id === updatedExpense.id) {
                                record = updatedExpense;
                            }

                            return record;
                        });
                    });
                }
                else {
                    await ExpenseAPI.updateExpense(
                        selectedExpense.organizer_id,
                        selectedExpense.event_id,
                        selectedExpense.id,
                        expenseValues
                    );

                    await loadExpenses();
                }
            }
            else if (hasEvent && event_id && organizerId) {
                const newExpenseValues =
                {
                    organizer_id: organizerId,
                    event_id: event_id,
                    user_id: "",
                    ...expenseValues
                };

                if (useTestData) {
                    const newExpense: EventExpenseRecord =
                    {
                        id: String(DateUtils.currentTimestamp()),
                        ...newExpenseValues
                    };

                    setExpenses((previousExpenses) => {
                        return [...previousExpenses, newExpense];
                    });
                }
                else {
                    await ExpenseAPI.createExpense(
                        newExpenseValues
                    );

                    await loadExpenses();
                }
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
     * handlePaid
     *
     * Updates the payment status of an expense record.
     *
     * Payment status is derived from user_id rather
     * than a separate Boolean database field.
     *
     * When marked paid, user_id is assigned the current
     * user's identifier.
     *
     * When marked unpaid, user_id is cleared.
     *
     * In the user-specific view, expenses no longer
     * associated with the current user are removed
     * from the displayed expense list.
     *
     * Supports both local test data and Firebase.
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
                if (useTestData) {
                    setExpenses((previousExpenses) => {
                        let records = previousExpenses.map(
                            (record) => {
                                let updatedRecord = record;

                                if (record.id === expenseId) {
                                    updatedRecord =
                                    {
                                        ...record,
                                        user_id: paidUserId
                                    };
                                }

                                return updatedRecord;
                            }
                        );

                        if (!hasEvent) {
                            records = records.filter((record) => {
                                return record.user_id === user_id;
                            });
                        }

                        return records;
                    });
                }
                else {
                    await ExpenseAPI.updateExpense(
                        expense.organizer_id,
                        expense.event_id,
                        expense.id,
                        {
                            user_id: paidUserId
                        }
                    );

                    await loadExpenses();
                }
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
     * Removes the expense from the local test-data
     * state or deletes the record through ExpenseAPI.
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
                if (useTestData) {
                    setExpenses((previousExpenses) => {
                        return previousExpenses.filter((record) => {
                            return record.id !== expenseId;
                        });
                    });
                }
                else {
                    await ExpenseAPI.deleteExpense(
                        expense.organizer_id,
                        expense.event_id,
                        expense.id
                    );

                    await loadExpenses();
                }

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

                    <Pressable
                        style={appStyles.addButton}
                        onPress={handleAddExpense}
                    >
                        <Text style={appStyles.addButtonText}>
                            + Add Expense
                        </Text>
                    </Pressable>
                </>
            )}

        </View>
    );
};

export default ExpensesScreen;