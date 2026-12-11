/**
 * File: Chore.ts
 * Project: BonFirio
 *
 * Description:
 * Defines the model and form metadata for chores
 * associated with an event.
 *
 * Chores represent activities to be performed during
 * an event and may be assigned to a participant.
 *
 * Database Collection:
 *   chores
 *
 * Record Identification:
 *   id           - Unique chore identifier.
 *   organizer_id - Event owner identifier.
 *   event_id     - Associated event identifier.
 *   user_id      - Assigned participant identifier.
 *
 * Database relationships and access permissions must
 * be enforced through application validation and
 * database security rules.
 */
import UsersAPI from "@/API/UsersAPI";

export const ChoreModel =
{
    id:
    {
        type: "text",
        label: "Chore ID",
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
        type: "text",
        label: "Event ID",
        required: true,
        editable: false,
        hidden: true
    },

    user_id:
    {
        type: "select",
        label: "Assigned To",
        required: false,
        editable: true,
        query: UsersAPI.getUserOptions
    },

    title:
    {
        type: "text",
        label: "Chore Title",
        required: true,
        editable: true
    },

    description:
    {
        type: "text",
        label: "Chore Description",
        required: false,
        editable: true,
        maxLength: 255
    },

    due_date:
    {
        type: "datetime",
        label: "Due Date",
        required: false,
        editable: true
    },

    isDone:
    {
        type: "boolean",
        label: "Completed",
        required: false,
        editable: true,
        defaultValue: false,
        hidden:true
    }
};

export type ChoreFormValues = Partial<
    Record<
        keyof typeof ChoreModel,
        string | number | boolean | Date | null
    >
>;