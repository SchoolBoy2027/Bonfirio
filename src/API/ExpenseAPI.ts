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
import EventsAPI from "./EventsAPI";
import type { EventExpenseRecord } from "@/model/dbSchema";

class ExpenseAPI
{
    /**
     * Retrieve all expenses for an organizer and event,
     * sorted by expense date.
     */
    public static async getExpenses(
        organizerId: string,
        eventId: string
    ): Promise<EventExpenseRecord[]>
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

        return expenses as unknown as EventExpenseRecord[];
    }

    /**
     * Retrieve a single expense by its record ID.
     */
    public static async getExpense(
        organizerId: string,
        eventId: string,
        expenseId: string
    ): Promise<EventExpenseRecord | null>
    {
        const expenses = await DBWrapper.select(
            "expenses",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: expenseId
            }
        );

        return (expenses[0] as unknown as EventExpenseRecord) ?? null;
    }

    /**
     * Create a new expense.
     *
     * Firebase generates a unique record ID.
     */
    public static async createExpense(
        values: Omit<EventExpenseRecord, "id">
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
        values: Partial<Omit<EventExpenseRecord, "id" | "organizer_id" | "event_id">>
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
     * Retrieves expenses assigned to the current user
     * or unassigned expenses for events in which the
     * current user is participating or organizing.
     *
     * @param userId User identifier.
     * @returns Expense records available to the user.
     */
    public static async getUserExpenses(
        userId: string
    ): Promise<EventExpenseRecord[]>
    {
        let records: EventExpenseRecord[] = [];

        if (userId)
        {
            const events = await EventsAPI.getUserEvents(userId);

            for (const event of events)
            {
                const expenses = await this.getExpenses(
                    event.organizer_id,
                    event.event_id
                );

                const filteredExpenses = expenses.filter((expense) =>
                {
                    return (
                        !expense.assigned_to_user_id ||
                        expense.assigned_to_user_id === userId
                    );
                });

                records.push(...filteredExpenses);
            }
        }

        return records;
    }
}

export default ExpenseAPI;