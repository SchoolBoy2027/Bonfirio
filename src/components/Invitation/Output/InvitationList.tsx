/**
 * File: InvitationList.tsx
 * Project: BonFirio
 * Location: components/Invitation/Output/
 *
 * Description:
 * Generates a collection of invitation cards
 * for the current user using invitation records
 * and their associated event records.
 *
 * Features:
 * - Filters invitations by current user.
 * - Supports optional event filtering.
 * - Resolves associated event information.
 * - Sorts invitations by event start date.
 * - Displays event name, dates, and location.
 * - Generates InvitationItem components for CardDeck.
 * - Delegates RSVP updates through callbacks.
 *
 * Props:
 * - user_id: Current user identifier.
 * - event_id: Optional event identifier.
 * - invitations: Collection of invitation records.
 * - events: Collection of event records.
 * - onRSVP: Required callback for changing RSVP status.
 */

import React from "react";

import InvitationItem from "./InvitationItem";

import type {
    InvitationRecord,
    EventRecord
} from "@/model/dbSchema";

/**
 * InvitationListProps
 *
 * Defines the properties and callback function
 * required to generate invitation cards.
 */
interface InvitationListProps
{
    user_id: string;
    event_id?: string;
    invitations: InvitationRecord[];
    events: EventRecord[];
    onRSVP: (
        invitationId: string,
        rsvpStatus: number
    ) => void;
}

/**
 * InvitationList
 *
 * Filters invitations addressed to the current user,
 * resolves their associated event information,
 * and generates card items compatible with CardDeck.
 *
 * Invitations are sorted by event start date
 * in ascending order.
 *
 * @param props Invitation list properties.
 * @returns Collection of invitation card items.
 */
const InvitationList = ({
    user_id,
    event_id,
    invitations,
    events,
    onRSVP
}: InvitationListProps) =>
{
    const hasEvent = Boolean(
        event_id && event_id !== "None"
    );

    /**
     * getEvent
     *
     * Retrieves the event associated with an
     * invitation record.
     *
     * @param eventId Event identifier.
     * @returns Matching event record or undefined.
     */
    const getEvent = (
        eventId: string
    ): EventRecord | undefined =>
    {
        const event = events.find((record) =>
        {
            return record.event_id === eventId;
        });

        return event;
    };

    /**
     * filterInvitation
     *
     * Determines whether an invitation should
     * be included in the displayed collection.
     *
     * Only invitations addressed to the current
     * user are included.
     *
     * When an event identifier is supplied,
     * invitations are restricted to that event.
     *
     * @param invitation Invitation record to evaluate.
     * @returns Boolean indicating record inclusion.
     */
    const filterInvitation = (
        invitation: InvitationRecord
    ): boolean =>
    {
        let includeInvitation = false;

        if (invitation.user_id === user_id)
        {
            if (hasEvent)
            {
                if (invitation.event_id === event_id)
                {
                    includeInvitation = true;
                }
            }
            else
            {
                includeInvitation = true;
            }
        }

        return includeInvitation;
    };

    /**
     * compareInvitations
     *
     * Compares two invitations using their associated
     * event start dates in ascending order.
     *
     * Invitations without matching event records
     * are sorted after invitations with valid events.
     *
     * @param firstInvitation First invitation record.
     * @param secondInvitation Second invitation record.
     * @returns Numeric sort comparison result.
     */
    const compareInvitations = (
        firstInvitation: InvitationRecord,
        secondInvitation: InvitationRecord
    ): number =>
    {
        let result = 0;

        const firstEvent =
            getEvent(firstInvitation.event_id);

        const secondEvent =
            getEvent(secondInvitation.event_id);

        if (firstEvent && secondEvent)
        {
            if (firstEvent.start_date < secondEvent.start_date)
            {
                result = -1;
            }
            else if (firstEvent.start_date > secondEvent.start_date)
            {
                result = 1;
            }
        }
        else if (firstEvent)
        {
            result = -1;
        }
        else if (secondEvent)
        {
            result = 1;
        }

        return result;
    };

    /*
     * Filter invitations according to the current
     * user and optional event identifier.
     */
    const filteredInvitations =
        invitations.filter(filterInvitation);

    /*
     * Sort invitations without modifying
     * the original collection.
     */
    const sortedInvitations =
        [...filteredInvitations];

    sortedInvitations.sort(compareInvitations);

    /*
     * Initialize the collection of card items.
     */
    const cards:
    {
        id: string;
        item: React.ReactElement;
    }[] = [];

    /*
     * Resolve associated event information and
     * generate invitation cards.
     */
    sortedInvitations.forEach((invitation) =>
    {
        const event = getEvent(invitation.event_id);

        if (event)
        {
            cards.push(
            {
                id: invitation.id,
                item: (
                    <InvitationItem
                        invitation={invitation}
                        event_name={event.title}
                        start_date={event.start_date}
                        end_date={event.end_date}
                        location_name={event.location_name}
                        address={event.address}
                        onRSVP={(rsvpStatus) =>
                        {
                            onRSVP(
                                invitation.id,
                                rsvpStatus
                            );
                        }}
                    />
                )
            });
        }
        else
        {
            console.warn(
                "Event not found for invitation:",
                invitation.id,
                invitation.event_id
            );
        }
    });

    return cards;
};

export default InvitationList;