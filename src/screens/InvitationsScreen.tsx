/**
 * File: InvitationsScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages invitations according to
 * the current application state.
 *
 * Application States:
 * - Mine: Invitations addressed to the current user.
 * - Event: All invitations for the selected event.
 * - Organizer: Management of event invitations.
 *
 * Features:
 * - Uses the shared application StateMachine.
 * - Displays invitations and associated event information.
 * - Displays all invitees when an event is selected.
 * - Restricts RSVP updates to the invited user.
 * - Supports invitation creation in organizer mode.
 * - Resolves registered users by email address.
 * - Delegates card generation to InvitationList.
 * - Delegates form rendering to InvitationForm.
 *
 * Database:
 * InvitationAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";

import {
    Alert,
    Pressable,
    Text,
    View,
    ScrollView
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import DateUtils from "@/components/lib/DateUtils";
import CardDeck from "@/components/lib/CardDeck";

import StateMachine, {
    AppState
} from "@/components/lib/StateMachine";

import InvitationList from "@/components/Invitation/Output/InvitationList";
import InvitationForm from "@/components/Invitation/Manage/InvitationForm";

import InvitationAPI from "../API/InvitationAPI";
import EventsAPI from "../API/EventsAPI";
import UsersAPI from "../API/UsersAPI";

import appStyles from "@/constants/appStyles";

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

/**
 * InvitationsScreen
 *
 * Displays and manages invitations according to
 * the current application state.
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
        user_id,
        isOrganizer
    } = route.params;

    const appState = StateMachine.getState(
        user_id,
        event_id,
        isOrganizer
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

    /*
     * Determines whether the current user can
     * create invitations for the selected event.
     */
    const canAddInvitation = Boolean(
        appState === AppState.Organizer &&
        event_id &&
        organizerId &&
        user_id &&
        organizerId === user_id
    );

    /**
     * Reloads invitation records when the current
     * navigation context changes.
     */
    useEffect(() =>
    {
        setShowForm(false);
        loadInvitations();

    }, [event_id, user_id, appState]);

    /**
     * loadInvitations()
     *
     * Loads invitation, event, and user records
     * from Firebase according to the application state.
     *
     * Mine:
     * Loads invitations addressed to the current user.
     *
     * Event and Organizer:
     * Loads all invitations associated with the
     * selected event.
     *
     * @returns Promise<void>
     */
    const loadInvitations = async (): Promise<void> =>
    {
        let invitationData: InvitationRecord[] = [];
        let event: EventRecord | null = null;

        try
        {
            const eventData =
                await EventsAPI.getEvents();

            const userData =
                await UsersAPI.getUsers() as unknown as UserRecord[];

            switch (appState)
            {
                case AppState.Mine:

                    if (user_id)
                    {
                        invitationData =
                            await InvitationAPI.getInvitations(
                                "",
                                "",
                                user_id
                            );
                    }

                    break;

                case AppState.Event:
                case AppState.Organizer:

                    if (event_id)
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

                    break;
            }

            setOrganizerId(event?.organizer_id ?? "");
            setInvitations(invitationData);
            setEvents(eventData);
            setUsers(userData);

            console.log("Application State:", appState);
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
     * getInvitation()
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
     * getInviteeUserId()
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
     * handleAddInvitation()
     *
     * Opens InvitationForm for creating an
     * invitation associated with the selected event.
     *
     * Available only in organizer mode.
     *
     * @returns void
     */
    const handleAddInvitation = (): void =>
    {
        if (canAddInvitation)
        {
            setShowForm(true);
        }
        else
        {
            Alert.alert(
                "Error",
                "Only the event organizer can add invitations."
            );
        }
    };

    /**
     * handleCancel()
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
     * handleSubmit()
     *
     * Creates a new invitation using validated
     * values supplied by InvitationForm.
     *
     * Resolves the invitee's registered user identifier
     * using the supplied email address.
     *
     * New invitations are initialized with a
     * Pending RSVP status by InvitationAPI.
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
            if (
                canAddInvitation &&
                event_id &&
                organizerId &&
                user_id
            )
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

                await InvitationAPI.createInvitation(
                    invitationValues
                );

                await loadInvitations();

                // TODO: Send invitation notification
                // to the registered invitee.

                // TODO: Send email invitation when the
                // invitee is not a registered user.

                handleCancel();
            }
            else
            {
                throw new Error(
                    "Only the event organizer can create invitations."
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
     * handleRSVP()
     *
     * Updates the RSVP status of an invitation
     * addressed to the current user.
     *
     * RSVP privileges are independent of the
     * current application state.
     *
     * RSVP Status:
     * - 1: Pending
     * - 2: Going
     * - 3: Declined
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

    /*
     * Generates invitation cards according to
     * the current application state.
     *
     * Event lookup, user lookup, filtering, sorting,
     * and card generation are handled by InvitationList.
     */
    const cards = InvitationList(
    {
        user_id: user_id ?? "",
        event_id: event_id,
        appState: appState,
        invitations: invitations,
        events: events,
        users: users,
        onRSVP: handleRSVP
    });

    /*
     * Initializes screen titles and empty-list
     * messages according to the application state.
     */
    let screenTitle = "My Invitations";

    let emptyMessage =
        "Loser! You have no invitations, you get NOTHING! GOOD DAY!.";

    switch (appState)
    {
        case AppState.Event:

            screenTitle = `R.S.V.P. for ${event_name}`;
            emptyMessage = "No invitations for this event.";

            break;

        case AppState.Organizer:

            screenTitle = `Invitations for ${event_name}`;
            emptyMessage = "No invitations have been created.";

            break;
    }

    // TODO: Prevent duplicate invitations for
    // the same event and invitee.

    // TODO: Implement organizer management of
    // outgoing invitations, including editing
    // and deleting existing invitation records.

    return (
        <View style={appStyles.container}>

            <Text style={appStyles.sectionTitle}>
                {screenTitle}
            </Text>

            {showForm && canAddInvitation && (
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

            {(!showForm || !canAddInvitation) && (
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

                    {canAddInvitation && (
                        <Pressable
                            style={appStyles.createButton}
                            onPress={handleAddInvitation}
                        >
                            <Text style={appStyles.createButtonText}>
                                + Add Invitation
                            </Text>
                        </Pressable>
                    )}
                </>
            )}

        </View>
    );
};

export default InvitationsScreen;