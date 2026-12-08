/**
 * File: EventsScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages upcoming events for the current user.
 *
 * Features:
 * - Uses EventList and CardDeck in list mode.
 * - Uses EventForm for adding and updating events.
 * - Supports event deletion.
 * - Displays events organized by the current user.
 * - Displays events accepted through invitations.
 * - Excludes events that ended before the current date.
 * - Sorts events by start date, ascending.
 * - Provides navigation to associated event activities.
 * - Supports local test data and database integration.
 *
 * Database:
 * EventsAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";


import {
    Pressable,
    Text,
    View,ScrollView
} from "react-native";

import CardDeck from "@/components/lib/CardDeck";
import DateUtils from "@/components/lib/DateUtils";

import EventList from "@/components/Event/Output/EventList";
import EventForm from "@/components/Event/Manage/EventForm";

import EventsAPI from "../API/EventsAPI";
import InvitationAPI from "../API/InvitationAPI";
import UsersAPI from "../API/UsersAPI";

import appStyles from "@/constants/appStyles";
import { Ionicons } from "@expo/vector-icons";

import {
    testEvents,
    testInvitations,
    testUsers
} from "@/data/testData";

import type {
    EventRecord,
    InvitationRecord,
    UserRecord
} from "@/model/dbSchema";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

type EventsScreenProps =
    NativeStackScreenProps<RootStackParamList, "EventsScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = false;

/**
 * EventsScreen
 *
 * Displays and manages events associated with the current user.
 *
 * @param props Navigation screen properties.
 * @returns React Native events screen.
 */
const EventsScreen = ({ navigation, route }: EventsScreenProps) =>
{
    const { user_id } = route.params;

    const [events, setEvents] =
        useState<EventRecord[]>([]);

    const [invitations, setInvitations] =
        useState<InvitationRecord[]>([]);

    const [users, setUsers] =
        useState<UserRecord[]>([]);

    const [showForm, setShowForm] =
        useState<boolean>(false);

    const [selectedEvent, setSelectedEvent] =
        useState<EventRecord | undefined>(undefined);

    useEffect(() =>
    {
        loadEvents();
    }, [user_id]);

    /**
     * Loads events, invitations, and users.
     *
     * EventList determines which events are associated
     * with the current user.
     */
    const loadEvents = async () =>
    {
        let eventData: EventRecord[] = [];
        let invitationData: InvitationRecord[] = [];
        let userData: UserRecord[] = [];

        try
        {
            if (useTestData)
            {
                eventData = testEvents;
                invitationData = testInvitations;
                userData = testUsers;
            }
            else
            {
                eventData = await EventsAPI.getEvents();

                invitationData =
                    await InvitationAPI.getInvitations();

                userData =
                    await UsersAPI.getUsers() as unknown as UserRecord[];
            }

            setEvents(eventData);
            setInvitations(invitationData);
            setUsers(userData);

            console.log("Current User:", user_id);
            console.log("Events Loaded:", eventData.length);
            console.log("Invitations Loaded:", invitationData.length);
            console.log("Users Loaded:", userData.length);
        }
        catch (error)
        {
            console.error("Error loading events:", error);
        }
    };

    const today =
        DateUtils.stringToDate(DateUtils.currentDate());

    // Include ongoing events and future events.
    const upcomingEvents = events.filter((event) =>
    {
        return event.end_date >= today;
    });

    // Sort by start date, ascending.
    const sortedEvents = [...upcomingEvents].sort((a, b) =>
    {
        let result = 0;

        if (a.start_date < b.start_date)
        {
            result = -1;
        }
        else if (a.start_date > b.start_date)
        {
            result = 1;
        }

        return result;
    });

    /**
     * Retrieves an event by its identifier.
     *
     * @param eventId Event identifier.
     * @returns Matching event record.
     */
    const getEvent = (eventId: string): EventRecord | undefined =>
    {
        const event = events.find((record) =>
        {
            return record.event_id === eventId;
        });

        return event;
    };

    /**
     * Handles event card selection.
     *
     * @param eventId Event identifier.
     */
    const handleEventPress = (eventId: string) =>
    {
        handleExpensePress(eventId);
    };

    /**
     * Opens the event creation form.
     */
    const handleAddEvent = () =>
    {
        setSelectedEvent(undefined);
        setShowForm(true);
    };

    /**
     * Opens an existing event for editing.
     *
     * @param eventId Event identifier.
     */
    const handleEditEvent = (eventId: string) =>
    {
        const event = getEvent(eventId);

        if (event)
        {
            setSelectedEvent(event);
            setShowForm(true);
        }
    };

    /**
     * Closes the event form.
     */
    const handleCancel = () =>
    {
        setSelectedEvent(undefined);
        setShowForm(false);
    };

    /**
     * Creates or updates an event record.
     *
     * @param values Validated event form values.
     */
    const handleSubmit = async (
        values: Record<string, string>
    ) =>
    {
        let latitude: number | null = null;
        let longitude: number | null = null;

        if (values.latitude)
        {
            latitude = Number(values.latitude);
        }

        if (values.longitude)
        {
            longitude = Number(values.longitude);
        }

        const eventValues =
        {
            title: values.title,
            description: values.description || null,
            start_date:
                DateUtils.stringToDate(values.start_date),
            end_date:
                DateUtils.stringToDate(values.end_date),
            location_name: values.location_name || null,
            address: values.address || null,
            latitude: latitude,
            longitude: longitude,
            event_type: values.event_type || "None"
        };

        if (useTestData)
        {
            if (selectedEvent)
            {
                const updatedEvent: EventRecord =
                {
                    ...selectedEvent,
                    ...eventValues
                };

                setEvents((previousEvents) =>
                {
                    return previousEvents.map((event) =>
                    {
                        let record = event;

                        if (event.event_id === updatedEvent.event_id)
                        {
                            record = updatedEvent;
                        }

                        return record;
                    });
                });
            }
            else
            {
                const newEvent: EventRecord =
                {
                    event_id: String(DateUtils.currentTimestamp()),
                    organizer_id: user_id,
                    ...eventValues,
                    created_at: DateUtils.timestampToDate(
                        DateUtils.currentTimestamp()
                    )
                };

                setEvents((previousEvents) =>
                {
                    return [...previousEvents, newEvent];
                });
            }

            handleCancel();
        }
        else
        {
            if (selectedEvent)
            {
                // await EventsAPI.updateEvent(
                //     selectedEvent.event_id,
                //     eventValues
                // );

                console.log(
                    "Update Event:",
                    selectedEvent.event_id,
                    eventValues
                );
            }
            else
            {
                const newEventValues =
                {
                    organizer_id: user_id,
                    ...eventValues,
                    created_at: DateUtils.timestampToDate(
                        DateUtils.currentTimestamp()
                    )
                };

                // await EventsAPI.createEvent(newEventValues);

                console.log("Create Event:", newEventValues);
            }

            // await loadEvents();
            // handleCancel();
        }
    };

    /**
     * Deletes an event record.
     *
     * @param eventId Event identifier.
     */
    const handleDeleteEvent = async (eventId: string) =>
    {
        if (useTestData)
        {
            setEvents((previousEvents) =>
            {
                return previousEvents.filter((event) =>
                {
                    return event.event_id !== eventId;
                });
            });

            handleCancel();
        }
        else
        {
            // await EventsAPI.deleteEvent(eventId);
            // await loadEvents();
            // handleCancel();

            console.log("Delete Event:", eventId);
        }
    };

    /**
     * Opens the event location screen.
     *
     * @param eventId Event identifier.
     */
    const handleLocationPress = (eventId: string) =>
    {
        const event = getEvent(eventId);

        if (event)
        {
            navigation.navigate("LocationScreen",
            {
                user_id: user_id,
                event_id: event.event_id,
                event_name: event.title,
                isOrganizer: event.organizer_id === user_id
            });
        }
    };

    /**
     * Opens the event invitations screen.
     *
     * @param eventId Event identifier.
     */
    const handleInvitationsPress = (eventId: string) =>
    {
        const event = getEvent(eventId);

        if (event)
        {
            navigation.navigate("InvitationsScreen",
            {
                user_id: user_id,
                event_id: event.event_id,
                event_name: event.title,
                isOrganizer: event.organizer_id === user_id
            });
        }
    };

    /**
     * Opens the event expenses screen.
     *
     * @param eventId Event identifier.
     */
    const handleExpensePress = (eventId: string) =>
    {
        const event = getEvent(eventId);

        if (event)
        {
            navigation.navigate("ExpensesScreen",
            {
                user_id: user_id,
                event_id: event.event_id,
                event_name: event.title,
                isOrganizer: event.organizer_id === user_id
            });
        }
    };

    /**
     * Opens the event chores screen.
     *
     * @param eventId Event identifier.
     */
    const handleChoresPress = (eventId: string) =>
    {
        const event = getEvent(eventId);

        if (event)
        {
            navigation.navigate("ChoresScreen",
            {
                user_id: user_id,
                event_id: event.event_id,
                event_name: event.title,
                isOrganizer: event.organizer_id === user_id
            });
        }
    };

    /**
     * Opens the event to-do screen.
     *
     * @param eventId Event identifier.
     */
    const handleToDoPress = (eventId: string) =>
    {
        const event = getEvent(eventId);

        if (event)
        {
            navigation.navigate("ToDoScreen",
            {
                user_id: user_id,
                event_id: event.event_id,
                event_name: event.title,
                isOrganizer: event.organizer_id === user_id
            });
        }
    };

    // Generate event cards using EventList.
    const cards = EventList(
    {
        user_id: user_id,
        events: sortedEvents,
        invitations: invitations,
        users: users,
        onCardPress: handleEventPress,
        onLocation: handleLocationPress,
        onInvitations: handleInvitationsPress,
        onExpenses: handleExpensePress,
        onChores: handleChoresPress,
        onToDos: handleToDoPress,
        onEdit: handleEditEvent,
        onDelete: handleDeleteEvent
    });

    return (
        <View style={appStyles.container}>

            {showForm && (
                <ScrollView>
                  <Pressable
                    onPress={handleCancel}
                    style={{
                        alignSelf: "flex-end",
                        padding: 1
                    }}
                    accessibilityLabel="Cancel"
                >
                    <Ionicons
                        name="close"
                        size={24}
                        color="#275640"
                    />
                </Pressable>
                    <EventForm
                        organizer_id={user_id}
                        event={selectedEvent}
                        onSubmit={handleSubmit}
                        onDelete={handleDeleteEvent}
                    />

                </ScrollView>
            )}

            {!showForm && (
                <>
                    <View style={appStyles.eventScroll}>

                        {cards.length > 0 && (
                            <CardDeck
                                cards={cards}
                                listStyle={true}
                            />
                        )}

                        {cards.length === 0 && (
                            <Text style={appStyles.emptyText}>
                                No upcoming events found.
                            </Text>
                        )}

                    </View>

                    <Pressable
                        style={appStyles.addButton}
                        onPress={handleAddEvent}
                    >
                        <Text style={appStyles.addButtonText}>
                            + Add Event
                        </Text>
                    </Pressable>
                </>
            )}

        </View>
    );
};

export default EventsScreen;