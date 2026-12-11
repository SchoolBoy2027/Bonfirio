/**
 * File: LocationsAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for event location information
 * through DBWrapper.
 *
 * Locations are stored within event records and can be
 * retrieved by organizer_id, event_id, or both.
 *
 * Functions:
 *   getLocations()    - Retrieves locations by organizer,
 *                       event, or both.
 *   getLocation()     - Retrieves a single event location.
 *   createLocation()  - Assigns a location to an existing event.
 *   updateLocation()  - Updates an existing event location.
 *   deleteLocation()  - Removes location information from an event.
 *
 * Database Collections:
 *   events
 *   users (organizer information)
 *
 * Dependencies:
 *   DBWrapFirebase.ts (imported as DBWrapper)
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapFirebase";

export type LocationRecord =
{
    event_id: string;
    organizer_id: string;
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

export type LocationWithOrganizer = LocationRecord &
{
    organizer:
    {
        first_name: string;
        last_name: string;
    } | null;
};

export type LocationValues =
{
    location_name: string | null;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
};

class LocationsAPI
{
    /**
     * Retrieve locations by organizer, event, or both,
     * sorted by event start date.
     */
    public static async getLocations(
        organizerId: string = "",
        eventId: string = ""
    ): Promise<LocationWithOrganizer[]>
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

        const locations = await DBWrapper.selectLJoin(
            "events",
            filters,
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

        return locations as unknown as LocationWithOrganizer[];
    }

    /**
     * Retrieve a single location by event_id,
     * optionally filtered by organizer_id.
     */
    public static async getLocation(
        eventId: string,
        organizerId: string = ""
    ): Promise<LocationWithOrganizer | null>
    {
        if (eventId === "")
        {
            throw new Error("Event ID is required.");
        }

        const locations = await this.getLocations(
            organizerId,
            eventId
        );

        return locations[0] ?? null;
    }

    /**
     * Assign location information to an existing event.
     */
    public static async createLocation(
        organizerId: string,
        eventId: string,
        values: LocationValues
    )
    {
        return await this.updateLocation(
            organizerId,
            eventId,
            values
        );
    }

    /**
     * Update location information for an existing event.
     */
    public static async updateLocation(
        organizerId: string,
        eventId: string,
        values: Partial<LocationValues>
    )
    {
        if (organizerId === "" || eventId === "")
        {
            throw new Error(
                "Organizer ID and event ID are required."
            );
        }

        return await DBWrapper.update(
            "events",
            values,
            {
                organizer_id: organizerId,
                event_id: eventId
            }
        );
    }

    /**
     * Remove location information from an existing event.
     *
     * The event record itself is retained.
     */
    public static async deleteLocation(
        organizerId: string,
        eventId: string
    )
    {
        return await this.updateLocation(
            organizerId,
            eventId,
            {
                location_name: null,
                address: null,
                latitude: null,
                longitude: null
            }
        );
    }
}

export default LocationsAPI;