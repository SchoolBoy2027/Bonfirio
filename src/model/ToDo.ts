/**
 * File: ToDo.ts
 * Project: BonFirio
 *
 * Description:
 * Defines the model and form metadata for ToDo items
 * associated with an event.
 *
 * ToDo items represent tasks to be completed prior
 * to an event and may be assigned to a participant.
 *
 * Database Collection:
 *   todos
 *
 * Record Identification:
 *   id           - Unique ToDo identifier.
 *   organizer_id - Event owner identifier.
 *   event_id     - Associated event identifier.
 *   user_id      - Assigned participant identifier.
 *
 * Validation Requirements:
 *   The due date should precede the event start date.
 *
 * Database relationships and access permissions must
 * be enforced through application validation and
 * database security rules.
 */

export const ToDoModel =
{
    id:
    {
        type: "text",
        label: "ToDo ID",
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
        type: "text",
        label: "Assigned To",
        required: false,
        editable: true,
        hidden: true
    },

    user_name:
    {
        type: "text",
        label: "Lucky Person",
        required: false,
        editable: false
    },

    task:
    {
        type: "text",
        label: "Task",
        required: true,
        editable: true
    },

    description:
    {
        type: "text",
        label: "Description",
        required: true,
        editable: true,
        maxLength: 255
    },

    dueDate:
    {
        type: "datetime",
        label: "Do On",
        required: false,
        editable: true
    },

    isDone:
    {
        type: "boolean",
        label: "Completed?",
        required: false,
        editable: true,
        defaultValue: false,
        
        hidden: true
    }
};

export type ToDoFormValues = Partial<
    Record<
        keyof typeof ToDoModel,
        string | number | boolean | Date | null
    >
>;