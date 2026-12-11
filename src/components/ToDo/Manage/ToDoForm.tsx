/**
 * File: ToDoForm.tsx
 * Project: BonFirio
 * Location: components/ToDo/Manage/
 *
 * Description:
 * Provides the form interface for creating and
 * modifying ToDo records associated with an event.
 *
 * Features:
 * - Initializes new ToDo records.
 * - Populates existing ToDo records for editing.
 * - Supports assigned users and due dates.
 * - Supports ToDo completion status.
 * - Provides Add, Update, and Delete operations.
 * - Delegates form generation to ToDoFormBuilder.
 * - Delegates database operations to the parent component.
 *
 * Props:
 * - organizer_id: Event organizer identifier.
 * - event_id: Associated event identifier.
 * - user_id: Assigned user identifier.
 * - todo: Optional existing ToDo record.
 * - onSubmit: Callback for creating or updating a record.
 * - onDelete: Callback for deleting a record.
 */

import { Pressable, Text, View } from "react-native";

import DateUtils from "../../lib/DateUtils";
import ToDoFormBuilder from "./ToDoFormBuilder";

import type { ToDoRecord } from "@/model/dbSchema";

/**
 * ToDoFormProps
 *
 * Defines the properties required to initialize
 * and manage the ToDo form.
 */
interface ToDoFormProps
{
    organizer_id: string;
    event_id: string;
    user_id: string;
    todo?: ToDoRecord;
    canEdit: boolean;
    onSubmit?: (values: Record<string, string>) => void;
    onDelete?: (todoId: string) => void;
}

/**
 * ToDoForm
 *
 * Initializes form values for creating or modifying
 * a ToDo record.
 *
 * Existing records populate the form using their
 * current values. New records are initialized
 * with default values.
 *
 * Database operations are handled by the parent
 * component through callback functions.
 *
 * @param props ToDo form properties.
 * @returns React Native ToDo form component.
 */
const ToDoForm = ({
    organizer_id,
    event_id,
    user_id,
    todo,
    canEdit,
    onSubmit,
    onDelete
}: ToDoFormProps) =>
{
    const initialValues: Record<string, string> =
    {
        organizer_id: organizer_id,
        event_id: event_id,
        user_id: user_id,
        user_name: "",
        task: "",
        description: "",
        dueDate: DateUtils.currentDate(),
        isDone: "false"
    };

    let submitButtonText = "Add ToDo";

    /*
     * Populate form values when modifying
     * an existing ToDo record.
     */
    if (todo)
    {
        initialValues.id = todo.id;
        initialValues.organizer_id = todo.organizer_id;
        initialValues.event_id = todo.event_id;
        initialValues.user_id = todo.user_id ?? "";
        initialValues.user_name = todo.user_name ?? "";
        initialValues.task = todo.task;
        initialValues.description = todo.description;
        initialValues.dueDate =
            DateUtils.dateToString(todo.dueDate);

        initialValues.isDone = String(todo.isDone);

        submitButtonText = "Update ToDo";
    }

    /**
     * handleSubmit
     *
     * Passes validated form values to the parent
     * component for creating or updating a ToDo record.
     *
     * @param values Validated ToDo form values.
     * @returns void
     */
    const handleSubmit = (
        values: Record<string, string>
    ): void =>
    {
        if (canEdit && onSubmit)
        {
            onSubmit(values);
        }
    };

    /**
     * handleDelete
     *
     * Passes the existing ToDo record identifier
     * to the parent component for deletion.
     *
     * @returns void
     */
    const handleDelete = (): void =>
    {
        if (canEdit && todo && onDelete)
        {
            onDelete(todo.id);
        }
    };

    // TODO: Populate assigned-user selection options
    // using participants associated with the event.

    return (
        <View>

            <ToDoFormBuilder
                initialValues={initialValues}
                submitButtonText={submitButtonText}
                canEdit={canEdit}
                onSubmit={handleSubmit}
            />

            {canEdit && todo && (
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
                    <Text
                        style={{
                            color: "#FFFFFF",
                            fontSize: 16
                        }}
                    >
                        Delete ToDo
                    </Text>
                </Pressable>
            )}

        </View>
    );
};

export default ToDoForm;