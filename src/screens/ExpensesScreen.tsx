
/**
 * File: ExpensesScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays expenses associated with a selected event.
 *
 * Features:
 * - Receives event_id from the parent screen.
 * - Displays expenses in a scrollable card list.
 * - Filters expenses by All or Last 30 Days.
 * - Sorts expenses by date, newest first.
 * - Supports local test data without database access.
 *
 * Database:
 * ExpensesAPI -> DBWrapper -> Supabase
 */

import { useEffect, useState } from "react";

import {
    FlatList,
    Pressable,
    Text,
    View
} from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import DateUtils from "@/components/lib/DateUtils";
import appStyles from "@/constants/appStyles";
import { testEventExpenses } from "@/data/testData";
import type { EventExpenseRecord } from "@/model/dbSchema";

type ExpensesScreenProps =
    NativeStackScreenProps<RootStackParamList, "ExpensesScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = true;


const ExpensesScreen = ({ route }: ExpensesScreenProps) => {

    const { event_id, event_name } = route.params;

    const [expenses, setExpenses] = useState<EventExpenseRecord[]>([]);
    const [showAll, setShowAll] = useState<boolean>(false);

    useEffect(() => {
        const loadExpenses = async () => {
            let expenseData: EventExpenseRecord[] = [];

            if (useTestData) {
                expenseData = testEventExpenses.filter((expense) => {
                    return expense.event_id === event_id;
                });
            } else {
                // Database integration will use ExpensesAPI.
                // expenseData = await ExpensesAPI.getExpenses(event_id);
            }

            setExpenses(expenseData);
        };

        loadExpenses();
    }, [event_id]);

    const cutoffDate = DateUtils.stringToDate(DateUtils.currentDate());

    if (cutoffDate) {
        cutoffDate.setDate(cutoffDate.getDate() - 30);
    }

    const filteredExpenses = expenses.filter((expense) => {
        let includeExpense = true;

        if (!showAll && cutoffDate) {
            const expenseDate = expense.dateTime;

            if (!expenseDate || expenseDate < cutoffDate) {
                includeExpense = false;
            }
        }

        return includeExpense;
    });

    const sortedExpenses = [...filteredExpenses].sort((a, b) => {
        let result = 0;

        if (a.dateTime > b.dateTime) {
            result = -1;
        } else if (a.dateTime < b.dateTime) {
            result = 1;
        }

        return result;
    });

    const handleExpensePress = (expenseId: string) => {
        console.log("Expense Press:", expenseId);
        // Open expense details or edit form later.
    };

    const handleAddExpense = () => {
        console.log("Add Expense for event:", event_id);
        // Navigate to the expense form later.
    };

    const handleToggleFilter = () => {
        setShowAll(!showAll);
    };

    return (
        <View style={appStyles.container}>

            <Text style={appStyles.sectionTitle}>
                Expenses for Event #{event_id}
            </Text>

            <Pressable
                style={appStyles.toggleButton}
                onPress={handleToggleFilter}
            >
                <Text style={appStyles.toggleText}>
                    {showAll ? "All" : "Last 30 Days"}
                </Text>
            </Pressable>

            <FlatList
                style={appStyles.expenseScroll}
                data={sortedExpenses}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={appStyles.expenseList}
                ListEmptyComponent={
                    <Text style={appStyles.emptyText}>
                        No expenses found for this event.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={appStyles.expenseCard}>

                        <Pressable
                            style={appStyles.expenseContent}
                            onPress={() => handleExpensePress(item.id)}
                        >
                            <Text style={appStyles.expenseTitle}>
                                {item.description}
                            </Text>

                            <Text style={appStyles.expenseDetail}>
                                Amount: ${item.amount.toFixed(2)}
                            </Text>

                            <Text style={appStyles.expenseDetail}>
                                Date: {DateUtils.dateToString(item.dateTime)}
                            </Text>
                        </Pressable>

                    </View>
                )}
            />

            <Pressable
                style={appStyles.addButton}
                onPress={handleAddExpense}
            >
                <Text style={appStyles.addButtonText}>
                    + Add Expense
                </Text>
            </Pressable>

        </View>
    );
};


export default ExpensesScreen;
