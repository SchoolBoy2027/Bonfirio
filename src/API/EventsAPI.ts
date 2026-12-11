/**
 * File: EventsAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the events collection
 * through DBWrapper.
 *
 * Functions:
 *   getEvents()    - Retrieves events with organizer information,
 *                    sorted by start_date.
 *   getEvent()     - Retrieves a single event by event_id.
 *   createEvent()  - Creates a new event record.
 *   updateEvent()  - Updates an existing event record.
 *   deleteEvent()  - Deletes an event record.
 *
 * Database Collections:
 *   events
 *   users (organizer information)
 *
 * Dependencies:
 *   DBWrapFirebase.ts as DBWrapper
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapFirebase";
import InvitationAPI from "./InvitationAPI";

type EventRecord =
    {
        event_id: string;
        organizer_id: string;
        title: string;
        description: string | null;
        start_date: Date;
        end_date: Date;
        location_name: string | null;
        address: string | null;
        latitude: number | null;
        longitude: number | null;
        event_type: string;
        created_at: Date;
    };

type EventWithOrganizer = EventRecord &
{
    organizer:
    {
        first_name: string;
        last_name: string;
    } | null;
};

class EventsAPI {
    /**
     * Retrieve all events with organizer information.
     */
    public static async getEvents(): Promise<EventWithOrganizer[]> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {},
            [
                {
                    table: "users",
                    localKey: "organizer_id",
                    foreignKey: "user_id",
                    alias: "organizer",
                    columns: ["first_name", "last_name"]
                }
            ],
            "start_date",
            true
        );

        return events as unknown as EventWithOrganizer[];
    }

    /**
     * getUserEvents()
     *
     * Retrieves events organized by the specified user
     * or events for which the user has a pending or
     * accepted invitation.
     *
     * Declined invitations are excluded unless the
     * user is the event organizer.
     *
     * @param userId Current user's unique identifier.
     * @returns Array of accessible event records.
     */
    public static async getUserEvents(
        userId: string
    ): Promise<EventRecord[]>
    {
        let records: EventRecord[] = [];

        if (userId)
        {
            const events = await this.getEvents();

            const invitations =
                await InvitationAPI.getInvitations(
                    "",
                    "",
                    userId
                );

            records = events.filter((event) =>
            {
                const isOrganizer =
                    event.organizer_id === userId;

                const isInvited = invitations.some((invitation) =>
                {
                    return (
                        invitation.event_id === event.event_id &&
                        (
                            invitation.rsvp_status === 1 ||
                            invitation.rsvp_status === 2
                        )
                    );
                });

                return isOrganizer || isInvited;
            });
        }

        return records;
    }

    /**
     * Retrieve a single event by event_id.
     */
    public static async getEvent(
        eventId: string
    ): Promise<EventWithOrganizer | null> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {
                event_id: eventId
            },
            [
                {
                    table: "users",
                    localKey: "organizer_id",
                    foreignKey: "user_id",
                    alias: "organizer",
                    columns: ["first_name", "last_name"]
                }
            ]
        );

        return (events[0] as unknown as EventWithOrganizer) ?? null;
    }

    /**
     * Create a new event.
     */
    public static async createEvent(
        values: Partial<EventRecord>
    ) {
        const eventId = await DBWrapper.generateRecordId(
            "events",
            values.organizer_id!
        );

        const record = {
            ...values,
            event_id: eventId,
            event_type: values.event_type ?? "None"
        };

        const records = await DBWrapper.insert(
            "events",
            record,
            eventId
        );

        return records;
    }

    /**
     * Update an existing event.
     */
    public static async updateEvent(
        eventId: string,
        values: Partial<EventRecord>
    ) {
        return await DBWrapper.update(
            "events",
            values,
            {
                event_id: eventId
            }
        );
    }

    /**
     * Delete an existing event.
     */
    public static async deleteEvent(
        eventId: string
    ) {
        return await DBWrapper.delete(
            "events",
            {
                event_id: eventId
            }
        );
    }

    /**
     * getEventOptions()
     *
     * Retrieves event identifiers and titles for select controls.
     */
    public static async getEventOptions()
    {
        return await DBWrapper.selectOptions(
            "events",
            "event_id",
            "title"
        );
    }
}

export default EventsAPI;