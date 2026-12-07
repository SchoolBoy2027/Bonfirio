
/**
 * File: EventsScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays upcoming events for the current user.
 *
 * Features:
 * - Uses CardDeck in list mode.
 * - Displays event name, start date, and end date.
 * - Shows events associated with user_ID in event_user.
 * - Excludes events that ended before the current date.
 * - Sorts events by start date, ascending.
 * - Supports local test data without database access.
 *
 * Database:
 * EventsAPI -> DBWrapper ->Firebase
 */

import { useEffect, useState } from "react";

import {
    Pressable,
    Text,
    View
} from "react-native";

import CardDeck from "@/components/lib/CardDeck";
import DateUtils from "@/components/lib/DateUtils";

import appStyles from "@/constants/appStyles";
import { testEvents, testUsers } from "@/data/testData";
import type { EventRecord } from "@/model/dbSchema";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

type EventsScreenProps =
    NativeStackScreenProps<RootStackParamList, "EventsScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = true;

// Temporary current user for testing.
// Replace with authenticated user_ID later.
const testUserID: string = "1";

const EventsScreen = ({ navigation }: EventsScreenProps) => {

    const [events, setEvents] = useState<EventRecord[]>([]);

    const user_ID = testUserID;

    useEffect(() => {

        const loadEvents = async () => {
            let eventData: EventRecord[] = [];

            if (useTestData) {

                const userEventIDs = testUsers
                    .filter((record) => {
                        return record.id === user_ID;
                    })
                    .map((record) => {
                        return record.id;
                    });

                eventData = testEvents.filter((event) => {
                    return userEventIDs.includes(event.id);
                });

            } else {
                // Database integration will use EventsAPI.
                // eventData = await EventsAPI.getUserEvents(user_ID);
            }

            setEvents(eventData);
        };

        loadEvents();

    }, [user_ID]);

    const today = new Date();

    // Include ongoing events and future events.
    const upcomingEvents = events.filter((event) => {
        return event.endDateTime >= today;
    });

    // Sort by start date, ascending.
    const sortedEvents = [...upcomingEvents].sort((a, b) => {
        let result = 0;

        if (a.startDateTime < b.startDateTime) {
            result = -1;
        } else if (a.startDateTime > b.startDateTime) {
            result = 1;
        }

        return result;
    });

    const handleEventPress = (eventId: string, eventName: string) => {
        console.log("Event Press:", eventId);

        navigation.navigate("ExpensesScreen", {
            event_id: eventId,
            event_name: eventName
        });
    };

    const handleAddEvent = () => {
        console.log("Add Event");
        // Navigate to the event form later.
    };

    // CardDeck uses the universal id/item card format.
    const cards = sortedEvents.map((event) => {
        return {
            id: String(event.id),
            item: (
                <Pressable
                    style={appStyles.eventCard}
                    onPress={() => handleEventPress(event.id, event.name ?? "None")}
                >
                    <Text style={appStyles.eventTitle}>
                        {event.name}
                    </Text>

                    <Text style={appStyles.eventDetail}>
                        Start Date: {DateUtils.dateToString(event.startDateTime)}
                    </Text>

                    <Text style={appStyles.eventDetail}>
                        End Date: {DateUtils.dateToString(event.endDateTime)}
                    </Text>
                </Pressable>
            )
        };
    });

    return (
        <View style={appStyles.container}>

            <View style={appStyles.eventScroll}>
                {cards.length > 0 ? (
                    <CardDeck
                        cards={cards}
                        listStyle={true}
                    />
                ) : (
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

        </View>
    );
};

export default EventsScreen;
