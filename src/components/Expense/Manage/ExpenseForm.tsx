/**
 * File: ExpenseForm.tsx
 * Project: BonFirio
 *
 * Description:
 * Handles adding, updating, and deleting expense records.
 *
 * Uses ExpenseFormBuilder to render and validate form inputs.
 * Record management is handled through parent callbacks.
 *
 * Location:
 * src/components/expenses/manage/ExpenseForm.tsx
 */

import { Pressable, Text, View } from "react-native";
import DateUtils from "../../lib/DateUtils";
import ExpenseFormBuilder from "./ExpenseFormBuilder";
import { EventExpenseRecord } from "@/model/dbSchema";

/**
 * ExpenseFormProps
 *
 * @property organizer_id - Event organizer identifier.
 * @property event_id - Associated event identifier.
 * @property user_id - User responsible for the expense.
 * @property expense - Optional existing expense record.
 * @property onSubmit - Callback for submitting form values.
 * @property onDelete - Callback for deleting an expense.
 */
interface ExpenseFormProps
{
    organizer_id: string;
    event_id: string;
    user_id: string;
    expense?: EventExpenseRecord;
    onSubmit?: (values: Record<string, string>) => void;
    onDelete?: (expenseId: string) => void;
}

/**
 * ExpenseForm
 *
 * Provides a form for creating, updating, and deleting
 * expense records.
 *
 * Initializes form values using an existing expense
 * or default values for a new expense.
 *
 * @param props Expense form properties.
 * @returns React Native expense form component.
 */
const ExpenseForm = ({
    organizer_id,
    event_id,
    user_id,
    expense,
    onSubmit,
    onDelete
}: ExpenseFormProps) =>
{
    const initialValues: Record<string, string> =
    {
        organizer_id: organizer_id,
        event_id: event_id,
        user_id: user_id,
        title: "",
        description: "",
        amount: "",
        split_type: "1",
        expense_date: DateUtils.currentDate()
    };

    let submitButtonText = "Add Expense";

    if (expense)
    {
        initialValues.id = expense.id;
        initialValues.organizer_id = expense.organizer_id;
        initialValues.event_id = expense.event_id;
        initialValues.user_id = expense.user_id;
        initialValues.title = expense.title;
        initialValues.description = expense.description ?? "";
        initialValues.amount = String(expense.amount);
        initialValues.split_type = String(expense.split_type);
        initialValues.expense_date =
            DateUtils.dateToString(expense.expense_date);

        submitButtonText = "Update Expense";
    }

    /**
     * Submit expense form values.
     *
     * @param values Validated form values.
     */
    const handleSubmit = (values: Record<string, string>) =>
    {
        if (onSubmit)
        {
            onSubmit(values);
        }
    };

    /**
     * Delete the existing expense record.
     */
    const handleDelete = () =>
    {
        if (expense && onDelete)
        {
            onDelete(expense.id);
        }
    };

    return (
        <View>
            <ExpenseFormBuilder
                initialValues={initialValues}
                submitButtonText={submitButtonText}
                onSubmit={handleSubmit}
            />

            {expense && (
                <Pressable
                    onPress={handleDelete}
                    style={{
                        backgroundColor: "#B22222",
                        padding: 12,
                        margin: 10,
                        borderRadius: 5,
                        alignItems: "center"
                    }}
                >
                    <Text style={{ color: "white", fontSize: 16 }}>
                        Delete Expense
                    </Text>
                </Pressable>
            )}
        </View>
    );
};

export default ExpenseForm;