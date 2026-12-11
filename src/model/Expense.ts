/**
 * File: Expense.ts
 * Project: BonFirio
 *
 * Description:
 * Defines the model and form metadata for expenses
 * associated with an event.
 *
 * Expenses may be assigned to a single participant
 * or shared among event participants.
 *
 * Database Collection:
 *   expenses
 *
 * Record Identification:
 *   id           - Unique expense identifier.
 *   organizer_id - Event owner identifier.
 *   event_id     - Associated event identifier.
 *   user_id      - Participant associated with the expense.
 *
 * Split Types:
 *   1 - Single payer.
 *   2 - Shared expense.
 *
 * Validation Requirements:
 *   Expense amount must be greater than or equal to zero.
 *   Split type must be either 1 or 2.
 *
 * Database relationships and access permissions must
 * be enforced through application validation and
 * database security rules.
 */
import UsersAPI from "@/API/UsersAPI";

export const ExpenseModel =
{
    id:
    {
        type: "text",
        label: "Expense ID",
        required: false,
        editable: false,
        hidden: true
    },

    organizer_id:
    {
        type: "text",
        label: "Organizer ID",
        required: true,
        editable: false,
        hidden: true
    },

    event_id:
    {
        type: "select",
        label: "Event ID",
        required: true,
        editable: false,
        hidden: true
    },
    title:
    {
        type: "text",
        label: "Expense Title",
        required: true,
        editable: true
    },
    description:
    {
        type: "text",
        label: "Description",
        required: false,
        editable: true,
        maxLength: 255
    },
    assigned_to_user_id:
    {
        type: "select",
        label: "Assigned to",
        required: true,
        editable: false,
        query: UsersAPI.getUserOptions
    },

    user_id:
    {
        type: "select",
        label: "Paid By",
        required: true,
        editable: false,
        query: UsersAPI.getUserOptions
    },

    amount:
    {
        type: "number",
        label: "Amount",
        required: true,
        editable: true,
        rule: "money"
    },

    split_type:
    {
        type: "select",
        label: "Split Type",
        required: true,
        editable: true,
        defaultValue: 1,
        options:
        [
            { value: "1", label: "Single" },
            { value: "2", label: "Shared" }
        ]
    },

    expense_date:
    {
        type: "datetime",
        label: "Expense Date",
        required: true,
        editable: false
    }
};

export type ExpenseFormValues = Partial<
    Record<
        keyof typeof ExpenseModel,
        string | number | boolean | Date | null
    >
>;