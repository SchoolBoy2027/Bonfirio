/**
 * File: ChoreForm.tsx
 * Project: BonFirio
 * Location: components/Chore/Manage/
 *
 * Description:
 * Provides the form interface for creating and
 * modifying chore records associated with an event.
 *
 * Features:
 * - Initializes new chore records.
 * - Populates existing chore records for editing.
 * - Supports assigned users and due dates.
 * - Supports chore completion status.
 * - Provides Add, Update, and Delete operations.
 * - Delegates form generation to ChoreFormBuilder.
 * - Delegates database operations to the parent component.
 *
 * Props:
 * - organizer_id: Event organizer identifier.
 * - event_id: Associated event identifier.
 * - user_id: Assigned user identifier.
 * - chore: Optional existing chore record.
 * - onSubmit: Callback for creating or updating a record.
 * - onDelete: Callback for deleting a record.
 */

import { Pressable, Text, View } from "react-native";

import DateUtils from "../../lib/DateUtils";
import ChoreFormBuilder from "./ChoreFormBuilder";

import type { EventChoreRecord } from "@/model/dbSchema";

/**
 * ChoreFormProps
 *
 * Defines the properties required to initialize
 * and manage the chore form.
 */
interface ChoreFormProps
{
    organizer_id: string;
    event_id: string;
    user_id: string;
    chore?: EventChoreRecord;
    onSubmit?: (values: Record<string, string>) => void;
    onDelete?: (choreId: string) => void;
    canEdit: boolean;
}

/**
 * ChoreForm
 *
 * Initializes form values for creating or modifying
 * a chore record.
 *
 * Existing records populate the form using their
 * current values. New records are initialized
 * with default values.
 *
 * Database operations are handled by the parent
 * component through callback functions.
 *
 * @param props Chore form properties.
 * @returns React Native chore form component.
 */
const ChoreForm = ({
    organizer_id,
    event_id,
    user_id,
    chore,
    canEdit,
    onSubmit,
    onDelete
}: ChoreFormProps) =>
{
    const initialValues: Record<string, string> =
    {
        organizer_id: organizer_id,
        event_id: event_id,
        user_id: user_id,
        title: "",
        description: "",
        due_date: DateUtils.currentDate(),
        isDone: "false"
    };

    let submitButtonText = "Add Chore";

    /*
     * Populate form values when modifying
     * an existing chore record.
     */
    if (chore)
    {
        initialValues.id = chore.id;
        initialValues.organizer_id = chore.organizer_id;
        initialValues.event_id = chore.event_id;
        initialValues.user_id = chore.user_id ?? "";
        initialValues.title = chore.title;
        initialValues.description = chore.description ?? "";

        initialValues.due_date =
            DateUtils.dateToString(chore.due_date);

        initialValues.isDone = String(chore.isDone);

        submitButtonText = "Update Chore";
    }

    /**
     * handleSubmit
     *
     * Passes validated form values to the parent
     * component for creating or updating a chore record.
     *
     * @param values Validated chore form values.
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
     * Passes the existing chore record identifier
     * to the parent component for deletion.
     *
     * @returns void
     */
    const handleDelete = (): void =>
    {
        if (canEdit && chore && onDelete)
        {
            onDelete(chore.id);
        }
    };

    // TODO: Populate assigned-user selection options
    // using participants associated with the event.

    return (
        <View>

            <ChoreFormBuilder
                initialValues={initialValues}
                submitButtonText={submitButtonText}
                onSubmit={handleSubmit}
                canEdit={canEdit}
            />

            {canEdit && chore && (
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
                        Delete Chore
                    </Text>
                </Pressable>
            )}

        </View>
    );
};

export default ChoreForm;