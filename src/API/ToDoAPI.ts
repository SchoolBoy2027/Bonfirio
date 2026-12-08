/**
 * File: ToDoAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the todos collection
 * through DBWrapper.
 *
 * ToDo items represent tasks to be completed prior to
 * an event. Each item is associated with an organizer
 * and an event and may be assigned to a participant.
 *
 * Functions:
 *   getToDos()   - Retrieves ToDo items for an organizer and event.
 *   getToDo()    - Retrieves a single ToDo item.
 *   createToDo() - Creates a new ToDo item.
 *   updateToDo() - Updates an existing ToDo item.
 *   deleteToDo() - Deletes an existing ToDo item.
 *
 * Database Collections:
 *   todos
 *
 * Dependencies:
 *   DBWrapFirebase.ts (imported as DBWrapper)
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapFirebase";

type ToDoRecord =
{
    id: string;
    organizer_id: string;
    event_id: string;
    user_id: string | null;
    user_name: string | null;
    task: string;
    description: string;
    dueDate: Date | null;
    isDone: boolean;
};

class ToDoAPI
{
    /**
     * Retrieve all ToDo items for an organizer and event,
     * sorted by due date.
     */
    public static async getToDos(
        organizerId: string,
        eventId: string
    ): Promise<ToDoRecord[]>
    {
        const todos = await DBWrapper.select(
            "todos",
            {
                organizer_id: organizerId,
                event_id: eventId
            },
            "dueDate",
            true
        );

        return todos as unknown as ToDoRecord[];
    }

    /**
     * Retrieve a single ToDo item by its record ID.
     */
    public static async getToDo(
        organizerId: string,
        eventId: string,
        todoId: string
    ): Promise<ToDoRecord | null>
    {
        const todos = await DBWrapper.select(
            "todos",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: todoId
            }
        );

        return (todos[0] as unknown as ToDoRecord) ?? null;
    }

    /**
     * Create a new ToDo item.
     *
     * Firebase generates a unique record ID.
     */
    public static async createToDo(
        values: Omit<ToDoRecord, "id">
    )
    {
        return await DBWrapper.insert(
            "todos",
            values
        );
    }

    /**
     * Update an existing ToDo item.
     */
    public static async updateToDo(
        organizerId: string,
        eventId: string,
        todoId: string,
        values: Partial<Omit<ToDoRecord, "id" | "organizer_id" | "event_id">>
    )
    {
        return await DBWrapper.update(
            "todos",
            values,
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: todoId
            }
        );
    }

    /**
     * Delete an existing ToDo item.
     */
    public static async deleteToDo(
        organizerId: string,
        eventId: string,
        todoId: string
    )
    {
        return await DBWrapper.delete(
            "todos",
            {
                organizer_id: organizerId,
                event_id: eventId,
                id: todoId
            }
        );
    }
    /**
     * getUserToDos
     *
     * Retrieves all ToDo records assigned to the
     * specified user across all events.
     *
     * Sorting is handled by ToDoList.
     *
     * @param userId Assigned user identifier.
     * @returns Promise<ToDoRecord[]>
     */
    public static async getUserToDos(
        userId: string
    ): Promise<ToDoRecord[]>
    {
        const records = await DBWrapper.select(
            "todos",
            {
                user_id: userId
            }
        );

        return records as unknown as ToDoRecord[];
    }


}

export default ToDoAPI;