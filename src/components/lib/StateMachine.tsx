/**
 * File: StateMachine.ts
 * Project: BonFirio
 *
 * Description:
 * Determines the operational state of application
 * screens using common navigation parameters.
 *
 * Operational States:
 * - Mine: Current user's records across events.
 * - Event: User-level access to a selected event.
 * - Organizer: Management of a selected event.
 *
 * Independent of individual features, navigation,
 * React components, and database implementation.
 */

export enum AppState
{
    Mine = "Mine",
    Event = "Event",
    Organizer = "Organizer"
}

class StateMachine
{
    /**
     * getState()
     *
     * Determines the current operational state.
     *
     * @param user_id - Current user identifier.
     * @param event_id - Selected event identifier.
     * @param isOrganizer - Organizer management mode.
     * @returns AppState
     */
    public static getState(
        user_id: string | undefined,
        event_id: string | undefined,
        isOrganizer: boolean = false
    ): AppState
    {
        let state = AppState.Mine;

        if (user_id && event_id && event_id !== "None")
        {
            if (isOrganizer)
            {
                state = AppState.Organizer;
            }
            else
            {
                state = AppState.Event;
            }
        }

        return state;
    }
}

export default StateMachine;