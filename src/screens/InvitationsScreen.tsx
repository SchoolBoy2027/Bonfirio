/**
 * File: InvitationsScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages invitations associated with
 * the current user and optional selected event.
 *
 * Features:
 * - Supports optional event_id.
 * - Displays invitations addressed to the current user.
 * - Displays event names, dates, and locations.
 * - Supports Going and Decline RSVP responses.
 * - Supports creation of new invitations.
 * - Resolves registered users by email address.
 * - Delegates card generation to InvitationList.
 * - Delegates form rendering to InvitationForm.
 * - Supports local test data and Firebase integration.
 *
 * Database:
 * InvitationAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";

import {
    Alert,
    Pressable,
    Text,
    View
} from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import DateUtils from "@/components/lib/DateUtils";
import CardDeck from "@/components/lib/CardDeck";

import InvitationList from "@/components/Invitation/Output/InvitationList";
import InvitationForm from "@/components/Invitation/Manage/InvitationForm";

import InvitationAPI from "../API/InvitationAPI";
import EventsAPI from "../API/EventsAPI";
import UsersAPI from "../API/UsersAPI";

import appStyles from "@/constants/appStyles";

import {
    testInvitations,
    testEvents,
    testUsers
} from "@/data/testData";

import type {
    InvitationRecord,
    EventRecord,
    UserRecord
} from "@/model/dbSchema";

/**
 * InvitationsScreenProps
 *
 * Defines the navigation properties supplied to
 * InvitationsScreen through the application navigator.
 */
type InvitationsScreenProps =
    NativeStackScreenProps<
        RootStackParamList,
        "InvitationsScreen"
    >;

// Set to false when connecting to the database.
const useTestData: boolean = false;

/**
 * InvitationsScreen
 *
 * Displays invitations addressed to the current user
 * across all events or for a selected event.
 *
 * Supports invitation creation and RSVP updates
 * using either local test data or Firebase.
 *
 * @param props Navigation screen properties.
 * @returns React Native invitations screen component.
 */
const InvitationsScreen = ({
    route
}: InvitationsScreenProps) =>
{
    const {
        event_id,
        event_name,
        user_id
    } = route.params;

    const hasEvent = Boolean(
        event_id && event_id !== "None"
    );

    const [invitations, setInvitations] =
        useState<InvitationRecord[]>([]);

    const [events, setEvents] =
        useState<EventRecord[]>([]);

    const [users, setUsers] =
        useState<UserRecord[]>([]);

    const [organizerId, setOrganizerId] =
        useState<string>("");

    const [showForm, setShowForm] =
        useState<boolean>(false);

    /**
     * Reloads invitation records when the current
     * user or selected event changes.
     */
    useEffect(() =>
    {
        loadInvitations();
    }, [event_id, user_id]);

    /**
     * loadInvitations
     *
     * Loads invitation, event, and user records
     * according to the current navigation context.
     *
     * When an event identifier is supplied, loads
     * invitations associated with the selected event.
     *
     * Otherwise, loads invitations addressed to
     * the current user across all events.
     *
     * Supports local test data and Firebase.
     *
     * @returns Promise<void>
     */
    const loadInvitations = async (): Promise<void> =>
    {
        let invitationData: InvitationRecord[] = [];
        let eventData: EventRecord[] = [];
        let userData: UserRecord[] = [];

        let event: EventRecord | null = null;

        try
        {
            if (useTestData)
            {
                eventData = testEvents;
                userData = testUsers;

                if (hasEvent)
                {
                    event = testEvents.find((record) =>
                    {
                        return record.event_id === event_id;
                    }) ?? null;

                    if (event)
                    {
                        const eventOrganizerId =
                            event.organizer_id;

                        invitationData =
                            testInvitations.filter((invitation) =>
                            {
                                return (
                                    invitation.event_id === event_id &&
                                    invitation.organizer_id === eventOrganizerId
                                );
                            });
                    }
                }
                else if (user_id)
                {
                    invitationData =
                        testInvitations.filter((invitation) =>
                        {
                            console.log("invitations"+ user_id);
                            return invitation.user_id === user_id;
                        });
                }
            }
            else
            {
                eventData = await EventsAPI.getEvents();

                userData =
                    await UsersAPI.getUsers() as unknown as UserRecord[];

                if (hasEvent && event_id)
                {
                    event = eventData.find((record) =>
                    {
                        return record.event_id === event_id;
                    }) ?? null;

                    if (event)
                    {
                        invitationData =
                            await InvitationAPI.getInvitations(
                                event.organizer_id,
                                event_id
                            );
                    }
                }
                else if (user_id)
                {
                    invitationData =
                        await InvitationAPI.getInvitations(
                            "",
                            "",
                            user_id
                        );
                }
            }

            setOrganizerId(event?.organizer_id ?? "");
            setInvitations(invitationData);
            setEvents(eventData);
            setUsers(userData);

            console.log("Current User:", user_id);
            console.log("Event ID:", event_id);
            console.log("Organizer ID:", event?.organizer_id);
            console.log(
                "Invitations Loaded:",
                invitationData.length
            );
        }
        catch (error)
        {
            console.error(
                "Error loading invitations:",
                error
            );

            Alert.alert(
                "Error",
                "Unable to load invitations."
            );
        }
    };

    /**
     * getInvitation
     *
     * Retrieves an invitation record from the
     * currently loaded collection.
     *
     * @param invitationId Invitation record identifier.
     * @returns Matching invitation or undefined.
     */
    const getInvitation = (
        invitationId: string
    ): InvitationRecord | undefined =>
    {
        const invitation = invitations.find((record) =>
        {
            return record.id === invitationId;
        });

        return invitation;
    };

    /**
     * getInviteeUserId
     *
     * Resolves a registered user's identifier
     * using their email address.
     *
     * Returns null when the invitee does not
     * have a registered user record.
     *
     * @param email Invitee email address.
     * @returns Registered user identifier or null.
     */
    const getInviteeUserId = (
        email: string
    ): string | null =>
    {
        let inviteeUserId: string | null = null;

        const normalizedEmail =
            email.trim().toLowerCase();

        const user = users.find((record) =>
        {
            const userEmail =
                record.email.trim().toLowerCase();

            return userEmail === normalizedEmail;
        });

        if (user)
        {
            inviteeUserId = user.user_id;
        }

        return inviteeUserId;
    };

    /**
     * handleAddInvitation
     *
     * Opens InvitationForm for creating an
     * invitation associated with the selected event.
     *
     * @returns void
     */
    const handleAddInvitation = (): void =>
    {
        if (hasEvent && organizerId && user_id)
        {
            setShowForm(true);
        }
        else if (!hasEvent)
        {
            // TODO: Display a list of events in which
            // the current user is participating or organizing.
            //
            // TODO: Allow the user to select an event
            // and initialize InvitationForm using the
            // selected event_id and organizer_id.

            Alert.alert(
                "Select Event",
                "Event selection will be available in a future update."
            );
        }
        else
        {
            Alert.alert(
                "Error",
                "Unable to identify the event or current user."
            );
        }
    };

    /**
     * handleCancel
     *
     * Closes InvitationForm and returns to
     * the invitation list.
     *
     * @returns void
     */
    const handleCancel = (): void =>
    {
        setShowForm(false);
    };

    /**
     * handleSubmit
     *
     * Creates a new invitation using validated
     * values supplied by InvitationForm.
     *
     * Resolves the invitee's registered user identifier
     * using the supplied email address.
     *
     * New invitations are initialized with a
     * Pending RSVP status.
     *
     * Supports local test data and Firebase.
     *
     * @param values Validated invitation form values.
     * @returns Promise<void>
     */
    const handleSubmit = async (
        values: Record<string, string>
    ): Promise<void> =>
    {
        try
        {
            if (hasEvent && event_id && organizerId && user_id)
            {
                const inviteeEmail =
                    values.invitee_email.trim();

                const inviteeUserId =
                    getInviteeUserId(inviteeEmail);

                const invitationValues =
                {
                    organizer_id: organizerId,
                    event_id: event_id,
                    user_id: inviteeUserId,
                    invited_by: user_id,
                    invitee_email: inviteeEmail,
                    sent_date: DateUtils.timestampToDate(
                        DateUtils.currentTimestamp()
                    )
                };

                if (useTestData)
                {
                    const newInvitation: InvitationRecord =
                    {
                        id: String(DateUtils.currentTimestamp()),
                        ...invitationValues,
                        rsvp_status: 1
                    };

                    setInvitations((previousInvitations) =>
                    {
                        return [
                            ...previousInvitations,
                            newInvitation
                        ];
                    });
                }
                else
                {
                    await InvitationAPI.createInvitation(
                        invitationValues
                    );

                    await loadInvitations();
                }

                // TODO: Send invitation notification
                // to the registered invitee.

                // TODO: Send email invitation when the
                // invitee is not a registered user.

                handleCancel();
            }
            else
            {
                throw new Error(
                    "An event and current user must be identified."
                );
            }
        }
        catch (error)
        {
            console.error(
                "Error creating invitation:",
                error
            );

            Alert.alert(
                "Error",
                "Unable to create invitation."
            );
        }
    };

    /**
     * handleRSVP
     *
     * Updates the RSVP status of an invitation
     * addressed to the current user.
     *
     * RSVP Status:
     * - 1: Pending
     * - 2: Going
     * - 3: Declined
     *
     * Supports local test data and Firebase.
     *
     * @param invitationId Invitation record identifier.
     * @param rsvpStatus Requested RSVP status.
     * @returns Promise<void>
     */
    const handleRSVP = async (
        invitationId: string,
        rsvpStatus: number
    ): Promise<void> =>
    {
        const invitation =
            getInvitation(invitationId);

        try
        {
            if (
                invitation &&
                user_id &&
                invitation.user_id === user_id
            )
            {
                if (rsvpStatus === 2 || rsvpStatus === 3)
                {
                    if (useTestData)
                    {
                        setInvitations((previousInvitations) =>
                        {
                            return previousInvitations.map((record) =>
                            {
                                let updatedRecord = record;

                                if (record.id === invitationId)
                                {
                                    updatedRecord =
                                    {
                                        ...record,
                                        rsvp_status: rsvpStatus
                                    };
                                }

                                return updatedRecord;
                            });
                        });
                    }
                    else
                    {
                        await InvitationAPI.updateInvitation(
                            invitation.organizer_id,
                            invitation.event_id,
                            invitation.id,
                            {
                                rsvp_status: rsvpStatus
                            }
                        );

                        await loadInvitations();
                    }
                }
            }
            else
            {
                Alert.alert(
                    "Error",
                    "Only the invited user can respond to this invitation."
                );
            }
        }
        catch (error)
        {
            console.error(
                "Error updating RSVP status:",
                error
            );

            Alert.alert(
                "Error",
                "Unable to update RSVP status."
            );
        }
    };

    /**
     * Generates invitation cards according to the
     * current user and optional event identifier.
     *
     * Event lookup, filtering, sorting, and card
     * generation are handled by InvitationList.
     */
    const cards = InvitationList(
    {
        user_id: user_id ?? "",
        event_id: event_id,
        invitations: invitations,
        events: events,
        onRSVP: handleRSVP
    });

    /*
     * Initializes screen titles and empty-list
     * messages according to the navigation context.
     */
    let screenTitle = "My Invitations";

    let emptyMessage =
        "Loser! You have no invitations, you get NOTHING! GOOD DAY!.";

    if (hasEvent)
    {
        screenTitle = `R.S.V.P. for ${event_name}`;

    }

    // TODO: Prevent duplicate invitations for
    // the same event and invitee.

    // TODO: Implement organizer management of
    // outgoing invitations, including editing
    // and deleting existing invitation records.

    // TODO: Implement permissions for sending
    // and managing invitations.

    return (
        <View style={appStyles.container}>

            <Text style={appStyles.sectionTitle}>
                {screenTitle}
            </Text>

            {showForm && (
                <View>

                    <InvitationForm
                        organizer_id={organizerId}
                        event_id={event_id ?? ""}
                        user_id={user_id ?? ""}
                        onSubmit={handleSubmit}
                    />

                    <Pressable
                        style={appStyles.toggleButton}
                        onPress={handleCancel}
                    >
                        <Text style={appStyles.toggleText}>
                            Cancel
                        </Text>
                    </Pressable>

                </View>
            )}

            {!showForm && (
                <>
                    {cards.length > 0 && (
                        <CardDeck
                            cards={cards}
                            listStyle={true}
                        />
                    )}

                    {cards.length === 0 && (
                        <Text style={appStyles.emptyText}>
                            {emptyMessage}
                        </Text>
                    )}

                    <Pressable
                        style={appStyles.addButton}
                        onPress={handleAddInvitation}
                    >
                        <Text style={appStyles.addButtonText}>
                            + Add Invitation
                        </Text>
                    </Pressable>
                </>
            )}

        </View>
    );
};

export default InvitationsScreen;