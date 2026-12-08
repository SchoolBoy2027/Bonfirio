/**
 * File: EventList.tsx
 * Project: BonFirio
 *
 * Description:
 * Converts eligible event records into card items for CardDeck.
 *
 * Features:
 * - Displays events organized by the current user.
 * - Displays events the current user has accepted.
 * - Displays organizer names.
 * - Calculates confirmed participant counts.
 * - Supports event selection, editing, and deletion.
 * - Supports navigation to associated event activities.
 */

import React from "react";
import EventItem from "./EventItem";

import type {
    EventRecord,
    InvitationRecord,
    UserRecord
} from "@/model/dbSchema";

/**
 * EventListProps
 *
 * @property user_id - Current user identifier.
 * @property events - Array of event records.
 * @property invitations - Array of invitation records.
 * @property users - Array of user records.
 * @property onCardPress - Event selection callback.
 * @property onLocation - Event location callback.
 * @property onInvitations - Event invitations callback.
 * @property onExpenses - Event expenses callback.
 * @property onChores - Event chores callback.
 * @property onToDos - Event to-do callback.
 * @property onEdit - Event editing callback.
 * @property onDelete - Event deletion callback.
 */
interface EventListProps
{
    user_id: string;
    events: EventRecord[];
    invitations: InvitationRecord[];
    users: UserRecord[];
    onCardPress?: (eventId: string) => void;
    onLocation?: (eventId: string) => void;
    onInvitations?: (eventId: string) => void;
    onExpenses?: (eventId: string) => void;
    onChores?: (eventId: string) => void;
    onToDos?: (eventId: string) => void;
    onEdit?: (eventId: string) => void;
    onDelete?: (eventId: string) => void;
}

/**
 * EventList
 *
 * Generates event card items for CardDeck.
 *
 * Includes events organized by the current user
 * and events for which the current user has
 * accepted an invitation.
 *
 * @param props Event list properties.
 * @returns Array of event card items.
 */
const EventList = ({
    user_id,
    events,
    invitations,
    users,
    onCardPress = () => {},
    onLocation = () => {},
    onInvitations = () => {},
    onExpenses = () => {},
    onChores = () => {},
    onToDos = () => {},
    onEdit = () => {},
    onDelete = () => {}
}: EventListProps) =>
{
    /**
     * Filters events associated with the current user.
     */
    const filteredEvents = events.filter((event) =>
    {
        const isOrganizer = event.organizer_id === user_id;

        const isParticipant = invitations.some((invitation) =>
        {
            return (
                invitation.event_id === event.event_id &&
                invitation.organizer_id === event.organizer_id &&
                invitation.user_id === user_id &&
                invitation.rsvp_status === 2
            );
        });

        return isOrganizer || isParticipant;
    });

    /**
     * Retrieves the organizer's display name.
     *
     * @param organizerId Organizer identifier.
     * @returns Organizer nickname.
     */
    const getOrganizerName = (organizerId: string): string =>
    {
        const organizer = users.find((user) =>
        {
            return user.user_id === organizerId;
        });

        return organizer?.nickname ?? "Unknown";
    };

    /**
     * Calculates the number of confirmed participants.
     *
     * @param event Event record.
     * @returns Number of accepted invitations.
     */
    const getParticipantCount = (event: EventRecord): number =>
    {
        const participants = invitations.filter((invitation) =>
        {
            return (
                invitation.event_id === event.event_id &&
                invitation.organizer_id === event.organizer_id &&
                invitation.rsvp_status === 2
            );
        });

        return participants.length;
    };

    /**
     * Generates card items for eligible events.
     */
    const cards = filteredEvents.map((event) =>
    {
        return {
            id: event.event_id,
            item: (
                <EventItem
                    event={event}
                    organizerName={getOrganizerName(event.organizer_id)}
                    participantCount={getParticipantCount(event)}
                    onPress={() => onCardPress(event.event_id)}
                    onLocation={() => onLocation(event.event_id)}
                    onInvitations={() => onInvitations(event.event_id)}
                    onExpenses={() => onExpenses(event.event_id)}
                    onChores={() => onChores(event.event_id)}
                    onToDos={() => onToDos(event.event_id)}
                    onEdit={() => onEdit(event.event_id)}
                    onDelete={() => onDelete(event.event_id)}
                />
            )
        };
    });

    return cards;
};

export default EventList;