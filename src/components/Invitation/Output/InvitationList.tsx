/**
 * File: InvitationList.tsx
 * Project: BonFirio
 * Location: components/Invitation/Output/
 *
 * Description:
 * Generates a collection of invitation cards
 * according to the current application state.
 *
 * Features:
 * - Displays current user's invitations in Mine mode.
 * - Displays all event invitations in Event mode.
 * - Displays all event invitations in Organizer mode.
 * - Resolves associated event information.
 * - Resolves invitee names using user records.
 * - Sorts invitations by event start date.
 * - Restricts RSVP controls to the invited user.
 * - Generates InvitationItem components for CardDeck.
 * - Delegates RSVP updates through callbacks.
 *
 * Props:
 * - user_id: Current user identifier.
 * - event_id: Optional event identifier.
 * - appState: Current application state.
 * - invitations: Collection of invitation records.
 * - events: Collection of event records.
 * - users: Collection of user records.
 * - onRSVP: Callback for changing RSVP status.
 */

import React from "react";

import InvitationItem from "./InvitationItem";

import { AppState } from "@/components/lib/StateMachine";

import type {
    InvitationRecord,
    EventRecord,
    UserRecord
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
    appState: AppState;
    invitations: InvitationRecord[];
    events: EventRecord[];
    users: UserRecord[];
    onRSVP: (
        invitationId: string,
        rsvpStatus: number
    ) => void;
}

/**
 * InvitationList
 *
 * Filters invitations according to the current
 * application state, resolves associated event
 * and user information, and generates card items
 * compatible with CardDeck.
 *
 * @param props Invitation list properties.
 * @returns Collection of invitation card items.
 */
const InvitationList = ({
    user_id,
    event_id,
    appState,
    invitations,
    events,
    users,
    onRSVP
}: InvitationListProps) =>
{
    /**
     * getEvent()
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
     * getInviteeName()
     *
     * Resolves the invitee's nickname using the
     * registered user identifier.
     *
     * Uses the invitation email address when the
     * invitee is not a registered user.
     *
     * @param invitation Invitation record.
     * @returns Invitee display name.
     */
    const getInviteeName = (
        invitation: InvitationRecord
    ): string =>
    {
        let inviteeName = invitation.invitee_email;

        const user = users.find((record) =>
        {
            return record.user_id === invitation.user_id;
        });

        if (user)
        {
            inviteeName = user.nickname;

            if (!inviteeName)
            {
                inviteeName =
                    `${user.first_name} ${user.last_name}`;
            }
        }

        if (
            user_id &&
            invitation.user_id === user_id
        )
        {
            inviteeName += " (You)";
        }

        return inviteeName;
    };

    /**
     * filterInvitation()
     *
     * Determines whether an invitation should
     * be included in the displayed collection.
     *
     * Mine:
     * Includes invitations addressed to the current user.
     *
     * Event and Organizer:
     * Includes all invitations for the selected event.
     *
     * @param invitation Invitation record to evaluate.
     * @returns Boolean indicating record inclusion.
     */
    const filterInvitation = (
        invitation: InvitationRecord
    ): boolean =>
    {
        let includeInvitation = false;

        switch (appState)
        {
            case AppState.Mine:

                includeInvitation =
                    Boolean(user_id) &&
                    invitation.user_id === user_id;

                break;

            case AppState.Event:
            case AppState.Organizer:

                includeInvitation =
                    invitation.event_id === event_id;

                break;
        }

        return includeInvitation;
    };

    /**
     * compareInvitations()
     *
     * Mine:
     * Sorts invitations by event start date.
     *
     * Event and Organizer:
     * Places the current user's invitation first,
     * followed by invitees alphabetized by name.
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

        if (appState === AppState.Mine)
        {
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
        }
        else
        {
            const firstIsCurrentUser =
                firstInvitation.user_id === user_id;

            const secondIsCurrentUser =
                secondInvitation.user_id === user_id;

            if (firstIsCurrentUser && !secondIsCurrentUser)
            {
                result = -1;
            }
            else if (!firstIsCurrentUser && secondIsCurrentUser)
            {
                result = 1;
            }
            else
            {
                const firstName =
                    getInviteeName(firstInvitation);

                const secondName =
                    getInviteeName(secondInvitation);

                result = firstName.localeCompare(
                    secondName,
                    undefined,
                    {
                        sensitivity: "base"
                    }
                );
            }
        }

        return result;
    };
    /*
     * Filter invitations according to the
     * current application state.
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
     * Display invitee names when viewing
     * invitations for a selected event.
     */
    const showInvitee =
        appState !== AppState.Mine;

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
        const event =
            getEvent(invitation.event_id);

        const inviteeName =
            getInviteeName(invitation);

        /*
         * RSVP privileges are independent of
         * the current application state.
         *
         * Only the invited user can respond.
         */
        const canRSVP = Boolean(
            user_id &&
            invitation.user_id === user_id
        );
/*
        console.log("RSVP Permission:",
        {
            invitee: inviteeName,
            current_user_id: user_id,
            invitation_user_id: invitation.user_id,
            canRSVP: canRSVP
        });
        console.log(
            inviteeName,
            user_id,
            invitation.user_id,
            invitation.rsvp_status,
            canRSVP
        );

*/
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
                        invitee_name={inviteeName}
                        canRSVP={canRSVP}
                        showInvitee={showInvitee}
                        onRSVP={(rsvpStatus) =>
                        {
                            if (canRSVP)
                            {
                                onRSVP(
                                    invitation.id,
                                    rsvpStatus
                                );
                            }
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