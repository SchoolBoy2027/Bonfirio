/**
 * File: InvitationAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the invitations collection
 * through DBWrapper.
 *
 * Invitations are associated with an organizer, an event,
 * and an invited participant.
 *
 * Functions:
 *   getInvitations()      - Retrieves invitations by organizer,
 *                           event, user, or RSVP status.
 *   getEventInvitations() - Retrieves all invitations for an event.
 *   getInvitation()       - Retrieves a single invitation.
 *   createInvitation()    - Creates a new invitation record.
 *   updateInvitation()    - Updates an existing invitation record.
 *   deleteInvitation()    - Deletes an existing invitation record.
 *   getParticipants()     - Retrieves confirmed event participants.
 *
 * RSVP Status:
 *   1 - Pending.
 *   2 - Going.
 *   3 - Not Going.
 *
 * Database Collections:
 *   invitations
 *
 * Dependencies:
 *   DBWrapFirebase.ts as DBWrapper
 *   dbSchema.ts
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapFirebase";

import type { InvitationRecord } from "@/model/dbSchema";

class InvitationAPI
{
    /**
     * getInvitations()
     *
     * Retrieves invitations by organizer, event, user,
     * RSVP status, or any combination of these filters.
     *
     * Results are sorted by sent_date.
     *
     * @param organizerId Event owner identifier.
     * @param eventId Associated event identifier.
     * @param userId Invited participant identifier.
     * @param rsvpStatus Invitation response status.
     * @returns Array of invitation records.
     */
    public static async getInvitations(
        organizerId: string = "",
        eventId: string = "",
        userId: string = "",
        rsvpStatus: number | null = null
    ): Promise<InvitationRecord[]>
    {
        const filters: Record<string, unknown> = {};

        if (organizerId !== "")
        {
            filters.organizer_id = organizerId;
        }

        if (eventId !== "")
        {
            filters.event_id = eventId;
        }

        if (userId !== "")
        {
            filters.user_id = userId;
        }

        if (rsvpStatus !== null)
        {
            filters.rsvp_status = rsvpStatus;
        }

        const invitations = await DBWrapper.select(
            "invitations",
            filters,
            "sent_date",
            true
        );

        return invitations as unknown as InvitationRecord[];
    }

    /**
     * getEventInvitations()
     *
     * Retrieves all invitations associated with an event,
     * regardless of RSVP status.
     *
     * @param organizerId Event owner identifier.
     * @param eventId Associated event identifier.
     * @returns Array of invitation records.
     */
    public static async getEventInvitations(
        organizerId: string,
        eventId: string
    ): Promise<InvitationRecord[]>
    {
        return await this.getInvitations(
            organizerId,
            eventId
        );
    }

    /**
     * getInvitation()
     *
     * Retrieves a single invitation by its record ID.
     *
     * @param organizerId Event owner identifier.
     * @param eventId Associated event identifier.
     * @param invitationId Unique invitation identifier.
     * @returns Invitation record or null if not found.
     */
    public static async getInvitation(
        organizerId: string,
        eventId: string,
        invitationId: string
    ): Promise<InvitationRecord | null>
    {
        const invitations = await DBWrapper.select(
            "invitations",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: invitationId
            }
        );

        return (invitations[0] as unknown as InvitationRecord) ?? null;
    }

    /**
     * createInvitation()
     *
     * Creates a new invitation record.
     *
     * Firebase generates a unique record ID.
     * The initial RSVP status is Pending.
     *
     * @param values Invitation record values.
     * @returns Array containing the created invitation.
     */
    public static async createInvitation(
        values: Omit<InvitationRecord, "id" | "rsvp_status">
    )
    {
        const invitation =
        {
            ...values,
            rsvp_status: 1
        };

        return await DBWrapper.insert(
            "invitations",
            invitation
        );
    }

    /**
     * updateInvitation()
     *
     * Updates an existing invitation record.
     *
     * @param organizerId Event owner identifier.
     * @param eventId Associated event identifier.
     * @param invitationId Unique invitation identifier.
     * @param values Fields and replacement values.
     * @returns Array of updated invitation records.
     */
    public static async updateInvitation(
        organizerId: string,
        eventId: string,
        invitationId: string,
        values: Partial<Omit<InvitationRecord, "id" | "organizer_id" | "event_id">>
    )
    {
        return await DBWrapper.update(
            "invitations",
            values,
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: invitationId
            }
        );
    }

    /**
     * getParticipants()
     *
     * Retrieves confirmed participants for an event.
     *
     * @param organizerId Event owner identifier.
     * @param eventId Associated event identifier.
     * @returns Array of confirmed invitation records.
     */
    public static async getParticipants(
        organizerId: string,
        eventId: string
    ): Promise<InvitationRecord[]>
    {
        return await this.getInvitations(
            organizerId,
            eventId,
            "",
            2
        );
    }

    /**
     * deleteInvitation()
     *
     * Deletes an existing invitation record.
     *
     * @param organizerId Event owner identifier.
     * @param eventId Associated event identifier.
     * @param invitationId Unique invitation identifier.
     * @returns Array of deleted invitation records.
     */
    public static async deleteInvitation(
        organizerId: string,
        eventId: string,
        invitationId: string
    )
    {
        return await DBWrapper.delete(
            "invitations",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: invitationId
            }
        );
    }
}

export default InvitationAPI;