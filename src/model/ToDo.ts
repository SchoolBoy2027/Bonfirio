/**
 * BonFirio model: ToDo
 * PostgreSQL table: todos
 *
 * SQL reference (run in Supabase SQL Editor, 
              not in React Native):
 *
 * CREATE TABLE todos (
 *     todo_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 *     event_id BIGINT NOT NULL REFERENCES events(event_id),
 *     description VARCHAR(255) NOT NULL,
 *     assigned_to UUID REFERENCES users(user_id),
 *     due_date TIMESTAMPTZ,
 *     completed BOOLEAN DEFAULT FALSE
 * );
 *
 * Note: Database constraints, 
              authentication, 
              and RLS must be enforced server-side.
 */

export const ToDoModel = {
                      todo_id: {
                                type: "text",
                                label: "ToDo ID",
                                required: false,
                                editable: false,
                                rule: "integer"
                      },
                      event_id: {
                                type: "string",
                                label: "Event ID",
                                required: true,
                                editable: false,
                                rule: "integer"
                      },

                      description: {
                                type: "text",
                                label: "ToDo Description",
                                required: true,
                                editable: true,
                                maxLength: 255
                      },
                      assigned_to: {
                                type: "text",
                                label: "Assigned To",
                                required: false,
                                editable: true,
                                rule: "uuid"
                      },
                      due_date: {
                                type: "datetime",
                                label: "Due by",
                                required: false,
                                editable: true
                      },
                      completed: {
                                type: "boolean",
                                label: "Completed?",
                                required: false,
                                editable: true,
                                defaultValue: false
                      },
};

export type ToDoFormValues = Partial<Record<keyof typeof ToDoModel,
  string | number | boolean | null>>;
