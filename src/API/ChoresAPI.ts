/**
 * File: ChoresAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the chores collection
 * through DBWrapper.
 *
 * Chores are associated with an organizer and an event.
 * Each chore has an independent record ID and may be
 * assigned to an individual participant.
 *
 * Functions:
 *   getChores()   - Retrieves chores for an organizer and event.
 *   getChore()    - Retrieves a single chore.
 *   createChore() - Creates a new chore.
 *   updateChore() - Updates an existing chore.
 *   deleteChore() - Deletes an existing chore.
 *
 * Database Collections:
 *   chores
 *
 * Dependencies:
 *   DBWrapFirebase.ts as DBWrapper.  
 *
 * All database operations are performed through DBWrapFirebase.
 */

import DBWrapper from "../components/lib/DBWrapFirebase";

type ChoreRecord =
{
    id: string;
    organizer_id: string;
    event_id: string;
    user_id: string | null;
    title: string;
    description: string | null;
    due_date: Date | null;
    isDone: boolean;
};

class ChoresAPI
{
    /**
     * Retrieve all chores for an organizer and event,
     * sorted by due date.
     */
    public static async getChores(
        organizerId: string,
        eventId: string
    ): Promise<ChoreRecord[]>
    {
        const chores = await DBWrapper.select(
            "chores",
            {
                organizer_id: organizerId,
                event_id: eventId
            },
            "due_date",
            true
        );

        return chores as unknown as ChoreRecord[];
    }

    /**
     * Retrieve a single chore by its record ID.
     */
    public static async getChore(
        organizerId: string,
        eventId: string,
        choreId: string
    ): Promise<ChoreRecord | null>
    {
        const chores = await DBWrapper.select(
            "chores",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: choreId
            }
        );

        return (chores[0] as unknown as ChoreRecord) ?? null;
    }

    /**
     * Create a new chore.
     *
     * Firebase generates a unique record ID.
     */
    public static async createChore(
        values: Omit<ChoreRecord, "id">
    )
    {
        return await DBWrapper.insert(
            "chores",
            values
        );
    }

    /**
     * Update an existing chore.
     */
    public static async updateChore(
        organizerId: string,
        eventId: string,
        choreId: string,
        values: Partial<Omit<ChoreRecord, "id" | "organizer_id" | "event_id">>
    )
    {
        return await DBWrapper.update(
            "chores",
            values,
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: choreId
            }
        );
    }

    /**
     * Delete an existing chore.
     */
    public static async deleteChore(
        organizerId: string,
        eventId: string,
        choreId: string
    )
    {
        return await DBWrapper.delete(
            "chores",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: choreId
            }
        );
    }
    /**
     * getUserChores
     *
     * Retrieves all chore records assigned to the
     * specified user across all events.
     *
     * Sorting is handled by ChoreList.
     *
     * @param userId Assigned user identifier.
     * @returns Promise<ChoreRecord[]>
     */
    public static async getUserChores(
        userId: string
    ): Promise<ChoreRecord[]>
    {
        const records = await DBWrapper.select(
            "chores",
            {
                user_id: userId
            }
        );

        return records as unknown as ChoreRecord[];
    }

}

export default ChoresAPI;