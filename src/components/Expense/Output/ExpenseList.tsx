/**
 * File: ExpenseList.tsx
 * Project: BonFirio
 *
 * Description:
 * Converts expense records into card items for CardDeck.
 *
 * Features:
 * - Uses EventExpenseRecord from the database schema.
 * - Supports expense selection.
 * - Supports paid status changes.
 * - Supports expense deletion.
 * - Determines paid status from user_id.
 */

import React from "react";
import ExpenseItem from "./ExpenseItem";
import { EventExpenseRecord } from "@/model/dbSchema";

/**
 * ExpenseListProps
 *
 * @property expenses - Array of expense records.
 * @property onCardPress - Expense selection callback.
 * @property onPaid - Expense payment status callback.
 * @property onDelete - Expense deletion callback.
 */
interface ExpenseListProps
{
    expenses: EventExpenseRecord[];
    onCardPress?: (expenseId: string) => void;
    onPaid?: (expenseId: string, paid: boolean) => void;
    onDelete?: (expenseId: string) => void;
}

/**
 * ExpenseList
 *
 * Generates expense card items for CardDeck.
 *
 * Paid status is determined by whether user_id
 * contains a user identifier.
 *
 * @param props Expense list properties.
 * @returns Array of expense card items.
 */
const ExpenseList = ({
    expenses,
    onCardPress = () => {},
    onPaid = () => {},
    onDelete = () => {}
}: ExpenseListProps) =>
{
    const cards = expenses.map((expense) =>
    {
        return {
            id: expense.id,
            item: (
                <ExpenseItem
                    expense={expense}
                    paid={Boolean(expense.user_id)}
                    onPress={() => onCardPress(expense.id)}
                    onPaid={(paid) => onPaid(expense.id, paid)}
                    onDelete={() => onDelete(expense.id)}
                />
            )
        };
    });

    return cards;
};

export default ExpenseList;