/**
 * File: ExpenseItem.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays an individual expense record.
 *
 * Features:
 * - Paid status checkbox.
 * - Displays expense date, title, description, and amount.
 * - Supports horizontal and vertical layouts.
 * - Provides selection, paid status, and deletion callbacks.
 * - Uses DateUtils for date formatting.
 */

import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import styles from "../../../constants/ExpenseItem";
import DateUtils from "../../lib/DateUtils";
import { EventExpenseRecord } from "@/model/dbSchema";

/**
 * ExpenseItemProps
 *
 * @property expense - Expense record to display.
 * @property paid - Current payment status.
 * @property onPaid - Callback when payment status changes.
 * @property onPress - Expense selection callback.
 * @property onDelete - Expense deletion callback.
 * @property horizontal - Controls the display orientation.
 */
interface ExpenseItemProps
{
    expense: EventExpenseRecord;
    paid?: boolean;
    onPaid?: (paid: boolean) => void;
    onPress?: () => void;
    onDelete?: () => void;
    horizontal?: boolean;
}

/**
 * ExpenseItem
 *
 * Displays an individual expense record with payment
 * status and record management controls.
 *
 * @param props Expense item properties.
 * @returns React Native expense item component.
 */
const ExpenseItem = ({
    expense,
    paid = false,
    onPaid,
    onPress,
    onDelete,
    horizontal = true
}: ExpenseItemProps) =>
{
    let paidIcon: "checkbox-outline" | "square-outline" =
        "square-outline";

    if (paid)
    {
        paidIcon = "checkbox-outline";
    }

    return (
        <Pressable
            style={[
                styles.container,
                horizontal && styles.horizontalContainer
            ]}
            onPress={onPress}
        >
            {/* Paid checkbox */}
            <Pressable
                onPress={(event) =>
                {
                    event.stopPropagation();

                    if (onPaid)
                    {
                        onPaid(!paid);
                    }
                }}
                accessibilityRole="checkbox"
                accessibilityLabel="Paid"
                accessibilityState={{ checked: paid }}
                style={{
                    padding: 8,
                    alignItems: "center"
                }}
            >
                <Ionicons
                    name={paidIcon}
                    size={28}
                    color="#275640"
                />

                <Text style={styles.label}>Paid</Text>
            </Pressable>

            <View style={horizontal && styles.dateField}>
                <Text style={styles.label}>Date</Text>
                <Text style={styles.date}>
                    {DateUtils.dateToString(expense.expense_date)}
                </Text>
            </View>

            <View style={horizontal && styles.descriptionField}>
                <Text style={styles.label}>Expense</Text>

                <Text style={[
                    styles.description,
                    horizontal && styles.horizontalValue
                ]}>
                    {expense.title}
                </Text>

                <Text style={styles.description}>
                    {expense.description ?? ""}
                </Text>
            </View>

            <View style={horizontal && styles.amountField}>
                <Text style={styles.label}>Amount</Text>

                <Text style={styles.value}>
                    {expense.amount.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD"
                    })}
                </Text>
            </View>

            {/* Delete button */}
            <Pressable
                onPress={(event) =>
                {
                    event.stopPropagation();

                    if (onDelete)
                    {
                        onDelete();
                    }
                }}
                style={styles.deleteButton}
            >
                <Ionicons
                    name="trash-outline"
                    size={24}
                    color="#e22727"
                />
            </Pressable>
        </Pressable>
    );
};

export default ExpenseItem;