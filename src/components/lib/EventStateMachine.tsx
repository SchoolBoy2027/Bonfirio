/**
 * File: EventStateMachine.ts
 * Project: BonFirio
 *
 * Description:
 * Determines the operational state of an application
 * feature based on the current user and event context.
 *
 * Operational States:
 *
 * - Mine:
 *   No specific event has been selected.
 *
 * - Organizer:
 *   An event has been selected and the current user
 *   is the organizer of that event.
 *
 * - Event:
 *   An event has been selected and the current user
 *   is not the organizer.
 *
 * Features:
 * - Centralizes operational state determination.
 * - Provides consistent state definitions across features.
 * - Eliminates repetitive conditional logic.
 * - Independent of database providers and UI components.
 *
 * Notes:
 * - Does not perform database operations.
 * - Does not establish user permissions.
 * - Does not verify event participation.
 * - Feature APIs determine behavior for each state.
 * 
 * import EventStateMachine, {
    EventState
} from "@/components/lib/EventStateMachine";

const state = EventStateMachine.getState(
    user_id,
    event_id,
    organizer_id
);

switch (state)
{
    case EventState.Organizer:
        // Organizer operations
        break;

    case EventState.Mine:
        // Personal operations
        break;

    case EventState.Event:
        // Event participant operations
        break;
}
 * 
 * 
 */

export enum EventState
{
    Organizer = "Organizer",
    Mine = "Mine",
    Event = "Event"
}

export default class EventStateMachine
{
    /**
     * getState()
     *
     * Determines the operational state based on the
     * current user and selected event.
     *
     * @param user_id - Current user's identifier.
     * @param event_id - Optional selected event identifier.
     * @param organizer_id - Optional event organizer identifier.
     * @returns EventState
     */
    public static getState(
        user_id: string,
        event_id?: string,
        organizer_id?: string
    ): EventState
    {
        let state: EventState = EventState.Mine;

        if (event_id && event_id !== "None")
        {
            if (user_id === organizer_id)
            {
                state = EventState.Organizer;
            }
            else
            {
                state = EventState.Event;
            }
        }

        return state;
    }
}