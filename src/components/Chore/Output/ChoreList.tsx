/**
 * File: ChoreList.tsx
 * Project: BonFirio
 * Location: components/Chore/Output/
 *
 * Description:
 * Generates a collection of chore cards based on
 * the current user and optional event identifier.
 *
 * Use Cases:
 * - No event_id:
 *   Displays all chores assigned to the current
 *   user across all events.
 *
 * - Event participant:
 *   Displays chores assigned to the current user
 *   for the specified event.
 *
 * - Event organizer:
 *   Displays all chores associated with the specified
 *   event, including assigned and unassigned chores.
 *
 * Features:
 * - Supports optional event filtering.
 * - Determines event ownership using organizer_id.
 * - Filters records by assigned user when appropriate.
 * - Resolves assigned user names from user records.
 * - Sorts records by due date in ascending order.
 * - Displays unscheduled chores last.
 * - Generates ChoreItem components for CardDeck.
 * - Delegates record operations through callbacks.
 *
 * Props:
 * - user_id: Current user identifier.
 * - event_id: Optional event identifier.
 * - chores: Collection of chore records.
 * - users: Collection of user records.
 * - onCardPress: Callback for selecting a chore.
 * - onComplete: Callback for changing completion status.
 * - onDelete: Callback for deleting a chore.
 */

import React from "react";

import ChoreItem from "./ChoreItem";

import type {
    EventChoreRecord,
    UserRecord
} from "@/model/dbSchema";

/**
 * ChoreListProps
 *
 * Defines the properties and callback functions
 * required to generate a collection of chore cards.
 */
interface ChoreListProps
{
    user_id: string;
    event_id?: string;
    chores: EventChoreRecord[];
    users: UserRecord[];
    onCardPress?: (choreId: string) => void;
    onComplete?: (choreId: string, isDone: boolean) => void;
    onDelete?: (choreId: string) => void;
}

/**
 * ChoreList
 *
 * Filters and sorts chore records according to the
 * current user and optional event identifier.
 *
 * Resolves assigned user names and converts the
 * resulting records into card items compatible
 * with the reusable CardDeck component.
 *
 * @param props Chore list properties.
 * @returns Collection of chore card items.
 */
const ChoreList = ({
    user_id,
    event_id,
    chores,
    users,
    onCardPress = () => {},
    onComplete = () => {},
    onDelete = () => {}
}: ChoreListProps) =>
{
    const hasEvent = Boolean(
        event_id && event_id !== "None"
    );

    /**
     * filterChore
     *
     * Determines whether a chore record should be
     * included in the displayed collection.
     *
     * When an event is specified, the organizer
     * can view all chores associated with that event.
     *
     * Participants can view only their assigned
     * chores for the specified event.
     *
     * Without an event identifier, the current user
     * can view their assigned chores across all events.
     *
     * @param chore Chore record to evaluate.
     * @returns Boolean indicating record inclusion.
     */
    const filterChore = (
        chore: EventChoreRecord
    ): boolean =>
    {
        let includeChore = false;

        if (hasEvent)
        {
            if (chore.event_id === event_id)
            {
                if (chore.organizer_id === user_id)
                {
                    includeChore = true;
                }
                else if (chore.user_id === user_id)
                {
                    includeChore = true;
                }
            }
        }
        else
        {
            if (chore.user_id === user_id)
            {
                includeChore = true;
            }
        }

        return includeChore;
    };

    /**
     * compareChores
     *
     * Compares two chore records by their due dates
     * in ascending order.
     *
     * Records without a due date are displayed
     * after records with scheduled due dates.
     *
     * @param firstChore First chore record.
     * @param secondChore Second chore record.
     * @returns Numeric sort comparison result.
     */
    const compareChores = (
        firstChore: EventChoreRecord,
        secondChore: EventChoreRecord
    ): number =>
    {
        let result = 0;

        if (firstChore.due_date && secondChore.due_date)
        {
            if (firstChore.due_date < secondChore.due_date)
            {
                result = -1;
            }
            else if (firstChore.due_date > secondChore.due_date)
            {
                result = 1;
            }
        }
        else if (firstChore.due_date)
        {
            result = -1;
        }
        else if (secondChore.due_date)
        {
            result = 1;
        }

        return result;
    };

    /**
     * getAssignedUserName
     *
     * Resolves the nickname associated with the
     * assigned user identifier.
     *
     * Returns Unassigned when no user is assigned
     * or Unknown User when the user cannot be found.
     *
     * @param userId Assigned user identifier.
     * @returns Assigned user's nickname.
     */
    const getAssignedUserName = (
        userId: string | null
    ): string =>
    {
        let userName = "Unassigned";

        if (userId)
        {
            userName = "Unknown User";

            const user = users.find((record) =>
            {
                return record.user_id === userId;
            });

            if (user)
            {
                userName = user.nickname;
            }
        }

        return userName;
    };

    /*
     * Filter records according to the current
     * user and event context.
     */
    const filteredChores = chores.filter(filterChore);

    /*
     * Sort the filtered records by due date
     * without modifying the original collection.
     */
    const sortedChores = [...filteredChores];

    sortedChores.sort(compareChores);

    /*
     * Generate card items, resolve assigned user
     * names, and associate each callback with its
     * corresponding chore record.
     */
    const cards = sortedChores.map((chore) =>
    {
        return {
            id: chore.id,
            item: (
                <ChoreItem
                    chore={chore}
                    assignedUserName={
                        getAssignedUserName(chore.user_id)
                    }
                    onPress={() =>
                    {
                        onCardPress(chore.id);
                    }}
                    onComplete={(isDone) =>
                    {
                        onComplete(chore.id, isDone);
                    }}
                    onDelete={() =>
                    {
                        onDelete(chore.id);
                    }}
                />
            )
        };
    });

    return cards;
};

export default ChoreList;