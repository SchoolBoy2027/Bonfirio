
/**
 * File: LocationsAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the events table through DBWrapper.
 *
 * Functions:
 *   getLocations()    - Retrieves events with organizer information,
 *                    sorted by start_date.
 *   getLocation()     - Retrieves a single event by event_id.
 *   createLocation()  - Creates a new event record.
 *   updateLocation()  - Updates an existing event record.
 *   deleteLocation()  - Deletes an event record.
 *
 * Database Tables:
 *   events
 *   users (organizer information)
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapper";
import Location from "../model/dbSchema";

type LocationRecord = {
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

type LocationWithOrganizer = LocationRecord & {
    organizer: {
        first_name: string;
        last_name: string;
    } | null;
};

class LocationsAPI {

    /**
     * Retrieve all events with organizer information.
     */
    static async getLocations(): Promise<LocationWithOrganizer[]> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {},
            "*, organizer:users!organizer_id(first_name, last_name)",
            "start_date",
            true
        );

        return events as unknown as LocationWithOrganizer[];
    }

    /**
     * Retrieve a single event by event_id.
     */
    static async getLocation(
        eventId: number
    ): Promise<LocationWithOrganizer | null> {
        const events = await DBWrapper.selectLJoin(
            "events",
            {
                event_id: eventId
            },
            "*, organizer:users!organizer_id(first_name, last_name)"
        );

        return (events[0] as unknown as LocationWithOrganizer) ?? null;
    }

    /**
     * Create a new event.
     */
    static async createLocation(
        values: Partial<LocationRecord>
    ) {
        return await DBWrapper.insert(
            "events",
            values
        );
    }

    /**
     * Update an existing event.
     */
    static async updateLocation(
        eventId: number,
        values: Partial<LocationRecord>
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
    static async deleteLocation(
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

export default LocationsAPI;
