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

import appStyles from "../../../constants/appStyles";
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
        <>
        <View style={appStyles.Card}>
            
        <Pressable onPress={onPress} >
            <Text style={ appStyles.CardTitle }>  {expense.title} </Text>
            <Text style={appStyles.CardTitle}>
                {expense.amount.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD"
                })}
            </Text>
            <Text style={appStyles.CardDetail}>
                {DateUtils.dateToString(expense.expense_date)}
            </Text>

            <View style={appStyles.CardTitleRow}>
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
                style={appStyles.checkBox}
            >
                <Ionicons
                    name={paidIcon}
                    size={appStyles.icon.height}
                    color={appStyles.icon.color}
                />
           
                <Text style={appStyles.CardDetail}>Paid</Text>
            </Pressable>
            
 
            <Text style={appStyles.CardDetail}>
                {expense.description ?? "This loser didn't feel the need to justify their actions to a peasant like you!"}
            </Text>
            <Pressable
                onPress={(event) =>
                {
                    event.stopPropagation();

                    if (onDelete)
                    {
                        onDelete();
                    }
                }}
                style={appStyles.deleteButton}
            >
                <Ionicons
                    name="trash-outline"
                    size={appStyles.deleteIcon.height}
                    color={appStyles.deleteIcon.color}
                />
            </Pressable>
            </View>
        </Pressable>
        </View>
        </>
    );
};

export default ExpenseItem;