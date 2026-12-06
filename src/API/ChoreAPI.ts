
/**
 * File: ChoresAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the events table through DBWrapper.
 *
 * Functions:
 *   getChores()    - Retrieves events with organizer information,
 *                    sorted by start_date.
 *   getChore()     - Retrieves a single event by event_id.
 *   createChore()  - Creates a new event record.
 *   updateChore()  - Updates an existing event record.
 *   deleteChore()  - Deletes an event record.
 *
 * Database Tables:
 *   events
 *   users (organizer information)
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapper";
import Chore from "../model/dbSchema";

type ChoreRecord = {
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

type ChoreWithOrganizer = ChoreRecord & {
    organizer: {
        first_name: string;
        last_name: string;
    } | null;
};

class ChoresAPI {

    /**
     * Retrieve all events with organizer information.
     */
    static async getChores(): Promise<ChoreWithOrganizer[]> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {},
            "*, organizer:users!organizer_id(first_name, last_name)",
            "start_date",
            true
        );

        return events as unknown as ChoreWithOrganizer[];
    }

    /**
     * Retrieve a single event by event_id.
     */
    static async getChore(
        eventId: number
    ): Promise<ChoreWithOrganizer | null> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {
                event_id: eventId
            },
            "*, organizer:users!organizer_id(first_name, last_name)"
        );

        return (events[0] as unknown as ChoreWithOrganizer) ?? null;
    }

    /**
     * Create a new event.
     */
    static async createChore(
        values: Partial<ChoreRecord>
    ) {
        return await DBWrapper.insert(
            "events",
            values
        );
    }

    /**
     * Update an existing event.
     */
    static async updateChore(
        eventId: number,
        values: Partial<ChoreRecord>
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
    static async deleteChore(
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

export default ChoresAPI;
