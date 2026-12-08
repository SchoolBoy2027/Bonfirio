/**
 * File: InvitationForm.tsx
 * Project: BonFirio
 * Location: components/Invitation/Manage/
 *
 * Description:
 * Provides the form interface for creating and
 * modifying invitation records associated with an event.
 *
 * Features:
 * - Initializes new invitation records.
 * - Populates existing invitation records for editing.
 * - Supports registered and unregistered invitees.
 * - Initializes new invitations with Pending status.
 * - Provides Add, Update, and Delete operations.
 * - Delegates form generation to InvitationFormBuilder.
 * - Delegates database operations to the parent component.
 *
 * Props:
 * - organizer_id: Event organizer identifier.
 * - event_id: Associated event identifier.
 * - user_id: Current user sending the invitation.
 * - invitation: Optional existing invitation record.
 * - onSubmit: Callback for creating or updating a record.
 * - onDelete: Callback for deleting a record.
 */

import { Pressable, Text, View } from "react-native";

import DateUtils from "../../lib/DateUtils";
import InvitationFormBuilder from "./InvitationFormBuilder";

import type { InvitationRecord } from "@/model/dbSchema";


/**
 * InvitationFormProps
 *
 * Defines the properties required to initialize
 * and manage the invitation form.
 */
interface InvitationFormProps {
    organizer_id: string;
    event_id: string;
    user_id: string;
    invitation?: InvitationRecord;
    onSubmit?: (values: Record<string, string>) => void;
    onDelete?: (invitationId: string) => void;
}

/**
 * InvitationForm
 *
 * Initializes form values for creating or modifying
 * an invitation record.
 *
 * Existing records populate the form using their
 * current values. New records are initialized
 * with default values.
 *
 * Database operations are handled by the parent
 * component through callback functions.
 *
 * @param props Invitation form properties.
 * @returns React Native invitation form component.
 */
const InvitationForm = ({
    organizer_id,
    event_id,
    user_id,
    invitation,
    onSubmit,
    onDelete
}: InvitationFormProps) => {
    const initialValues: Record<string, string> =
    {
        organizer_id: organizer_id,
        event_id: event_id,
        user_id: "",
        invited_by: user_id,
        invitee_email: "",
        rsvp_status: "1",
        sent_date: DateUtils.currentDate()
    };

    let submitButtonText = "Add Invitation";

    /*
     * Populate form values when modifying
     * an existing invitation record.
     */
    if (invitation) {
        initialValues.id = invitation.id;
        initialValues.organizer_id = invitation.organizer_id;
        initialValues.event_id = invitation.event_id;
        initialValues.user_id = invitation.user_id ?? "";
        initialValues.invited_by = invitation.invited_by;
        initialValues.invitee_email = invitation.invitee_email;

        initialValues.rsvp_status =
            String(invitation.rsvp_status);

        initialValues.sent_date =
            DateUtils.dateToString(invitation.sent_date);

        submitButtonText = "Update Invitation";
    }

    /**
     * handleSubmit
     *
     * Passes validated form values to the parent
     * component for creating or updating an
     * invitation record.
     *
     * @param values Validated invitation form values.
     * @returns void
     */
    const handleSubmit = (
        values: Record<string, string>
    ): void => {
        if (onSubmit) {
            onSubmit(values);
        }
    };

    /**
     * handleDelete
     *
     * Passes the existing invitation record identifier
     * to the parent component for deletion.
     *
     * @returns void
     */
    const handleDelete = (): void => {
        if (invitation && onDelete) {
            onDelete(invitation.id);
        }
    };

    // TODO: Resolve invitee_email against registered
    // users to populate the invitation's user_id.

    // TODO: Prevent duplicate invitations for the
    // same event and invitee.

    // TODO: Restrict RSVP status changes to the
    // invited user.

    return (
        <View>

            <InvitationFormBuilder
                initialValues={initialValues}
                submitButtonText={submitButtonText}
                onSubmit={handleSubmit}
            />

            {invitation && (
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
                        Delete Invitation
                    </Text>
                </Pressable>
            )}
        </View>
    );
};

export default InvitationForm;