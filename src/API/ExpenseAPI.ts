/**
 * File: ExpenseAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the expenses collection
 * through DBWrapper.
 *
 * Expenses are associated with an organizer and an event.
 * Each expense has an independent record ID and identifies
 * the participant responsible for the payment.
 *
 * Functions:
 *   getExpenses()   - Retrieves expenses for an organizer and event.
 *   getExpense()    - Retrieves a single expense.
 *   createExpense() - Creates a new expense record.
 *   updateExpense() - Updates an existing expense record.
 *   deleteExpense() - Deletes an expense record.
 *
 * Database Collections:
 *   expenses
 *
 * Dependencies:
 *   DBWrapFirebase.ts (imported as DBWrapper)
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapFirebase";

type ExpenseRecord =
{
    id: string;
    organizer_id: string;
    event_id: string;
    user_id: string;
    title: string;
    description: string | null;
    amount: number;
    split_type: number;
    expense_date: Date;
};

class ExpenseAPI
{
    /**
     * Retrieve all expenses for an organizer and event,
     * sorted by expense date.
     */
    public static async getExpenses(
        organizerId: string,
        eventId: string
    ): Promise<ExpenseRecord[]>
    {
        const expenses = await DBWrapper.select(
            "expenses",
            {
                organizer_id: organizerId,
                event_id: eventId
            },
            "expense_date",
            true
        );

        return expenses as unknown as ExpenseRecord[];
    }

    /**
     * Retrieve a single expense by its record ID.
     */
    public static async getExpense(
        organizerId: string,
        eventId: string,
        expenseId: string
    ): Promise<ExpenseRecord | null>
    {
        const expenses = await DBWrapper.select(
            "expenses",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: expenseId
            }
        );

        return (expenses[0] as unknown as ExpenseRecord) ?? null;
    }

    /**
     * Create a new expense.
     *
     * Firebase generates a unique record ID.
     */
    public static async createExpense(
        values: Omit<ExpenseRecord, "id">
    )
    {
        return await DBWrapper.insert(
            "expenses",
            values
        );
    }

    /**
     * Update an existing expense.
     */
    public static async updateExpense(
        organizerId: string,
        eventId: string,
        expenseId: string,
        values: Partial<Omit<ExpenseRecord, "id" | "organizer_id" | "event_id">>
    )
    {
        return await DBWrapper.update(
            "expenses",
            values,
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: expenseId
            }
        );
    }

    /**
     * Delete an existing expense.
     */
    public static async deleteExpense(
        organizerId: string,
        eventId: string,
        expenseId: string
    )
    {
        return await DBWrapper.delete(
            "expenses",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: expenseId
            }
        );
    }

    /**
     * Retrieves all expenses associated with a user,
     * regardless of the associated event.
     *
     * @param userId User identifier.
     * @returns Expense records associated with the user.
     */
    public static async getUserExpenses(
        userId: string
    ): Promise<ExpenseRecord[]>
    {
        const records = await DBWrapper.select(
            "expenses",
            {
                user_id: userId
            }
        );

        return records as ExpenseRecord[];
    }
}

export default ExpenseAPI;