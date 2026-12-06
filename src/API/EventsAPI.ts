
/**
 * File: EventsAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the events table through DBWrapper.
 *
 * Functions:
 *   getEvents()    - Retrieves events with organizer information,
 *                    sorted by start_date.
 *   getEvent()     - Retrieves a single event by event_id.
 *   createEvent()  - Creates a new event record.
 *   updateEvent()  - Updates an existing event record.
 *   deleteEvent()  - Deletes an event record.
 *
 * Database Tables:
 *   events
 *   users (organizer information)
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapper";
import Event from "../model/dbSchema";

type EventRecord = {
    event_id: number;
    organizer_id: number;
    title: string;
    description: string | null;
    start_date: string;
    end_date: string;
    location_name: string | null;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
    created_at: string;
};

type EventWithOrganizer = EventRecord & {
    organizer: {
        first_name: string;
        last_name: string;
    } | null;
};

class EventsAPI {

    /**
     * Retrieve all events with organizer information.
     */
    static async getEvents(): Promise<EventWithOrganizer[]> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {},
            "*, organizer:users!organizer_id(first_name, last_name)",
            "start_date",
            true
        );

        return events as unknown as EventWithOrganizer[];
    }

    /**
     * Retrieve a single event by event_id.
     */
    static async getEvent(
        eventId: number
    ): Promise<EventWithOrganizer | null> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {
                event_id: eventId
            },
            "*, organizer:users!organizer_id(first_name, last_name)"
        );

        return (events[0] as unknown as EventWithOrganizer) ?? null;
    }

    /**
     * Create a new event.
     */
    static async createEvent(
        values: Partial<EventRecord>
    ) {
        return await DBWrapper.insert(
            "events",
            values
        );
    }

    /**
     * Update an existing event.
     */
    static async updateEvent(
        eventId: number,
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
    static async deleteEvent(
        eventId: number
    ) {
        return await DBWrapper.delete(
            "events",
            {
                event_id: eventId
            }
        );
    }
}

export default EventsAPI;
