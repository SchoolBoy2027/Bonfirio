
/**
 * File: CalendarScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays events on a monthly calendar with a scrollable
 * event list for the selected date.
 *
 * Features:
 * - Highlights multi-day events on the calendar.
 * - Lists events for the selected date.
 * - Scrollable event card area.
 * - Today button returns to the current date.
 * - Provides Expenses, Chores, and Participants buttons.
 * - Navigates to ExpensesScreen using event_id.
 * - Supports local test data without database access.
 * - Uses DateUtils for date operations.
 */

import { useEffect, useState } from "react";
import {
    FlatList,
    Pressable,
    Text,
    View
} from "react-native";
import EventsAPI from "../API/EventsAPI";
import { calendarSelectedDate } from "../constants/appStyles";

import { Calendar, type DateData } from "react-native-calendars";

import { Ionicons } from "@expo/vector-icons";

import DateUtils from "@/components/lib/DateUtils";
import appStyles from "../constants/appStyles";
import { testEvents, testInvitations, testUsers } from "../data/testData";
import { EventRecord } from "../model/dbSchema";

import type { CalendarScreenProps } from "../navigation/AppNavigator";





// Set to false when connecting to the database.
const useTestData: boolean = false;


const CalendarScreen = ({ navigation, route }: CalendarScreenProps) => {
    const { user_id } = route.params;

    const [selectedDate, setSelectedDate] =
        useState<string>(DateUtils.currentDate());

    const [events, setEvents] =
        useState<EventRecord[]>([]);

    useEffect(() => {
        loadEvents();
    }, []);

    /**
     * Load events from local test data or the database.
     */
    const loadEvents = async () => {
        try {
            if (useTestData) {
                setEvents(testEvents);
            }
            else {
                const records = await EventsAPI.getUserEvents(user_id);

                console.log("Start date:", records[0]?.start_date);
                console.log("End date:", records[0]?.end_date);
                setEvents(records);
            }
        }
        catch (error) {
            console.error("Error loading events:", error);
        }
    };

    // Build calendar event highlighting.
    const markedDates: Record<string, any> = {};

    events.forEach((event) => {
        if (event.start_date && event.end_date) {
            const current = DateUtils.copyDate(event.start_date);
            const end = event.end_date;

            while (
                !Number.isNaN(current.getTime()) &&
                !Number.isNaN(end.getTime()) &&
                DateUtils.dateToString(current) <= DateUtils.dateToString(end)
            ) {
                const date = DateUtils.dateToString(current);
                markedDates[date] = {
                    startingDay: date === DateUtils.dateToString(event.start_date),
                    endingDay: date === DateUtils.dateToString(event.end_date),
                    color: "#f16704",
                    textColor: "#FFFFFF"
                };

                current.setDate(current.getDate() + 1);
            }
        }
    });

    // Highlight the selected date in green.
    markedDates[selectedDate] = {
        ...markedDates[selectedDate],
        color: calendarSelectedDate.color,
        textColor: calendarSelectedDate.textColor
    };

    // Find events occurring on the selected date.
    const selectedEvents = events.filter((event) => {
        return (
            selectedDate >= DateUtils.dateToString(event.start_date) &&
            selectedDate <= DateUtils.dateToString(event.end_date)
        );
    });

    const handleMonthChange = (month: DateData) => {
        setSelectedDate(month.dateString);
    };

    const handleDayPress = (day: DateData) => {
        setSelectedDate(day.dateString);
    };

    const handleTodayPress = () => {
        setSelectedDate(DateUtils.currentDate());
    };

    let isOrganizer = false;

    const handleEventPress = (event: EventRecord): void =>
    {
        if (event && event.organizer_id === user_id)
        {
            navigation.navigate("EventsScreen",
            {
                user_id: user_id,
                editEventId: event.event_id
            });
        }
    };

    const handleExpensePress = (event: EventRecord) => {
        navigation.navigate("ExpensesScreen", {
            event_id: event.event_id ?? "None",
            event_name: event.title ?? "None",
            isOrganizer: event.organizer_id === user_id,
            user_id: user_id

        });
    };

    const handleChoresPress = (event: EventRecord) => {
        navigation.navigate("ChoresScreen", {
            event_id: event.event_id ?? "None",
            event_name: event.title ?? "None",
            isOrganizer: event.organizer_id === user_id,
            user_id: user_id
        });
    };

    const handleListPress = () => {
        navigation.navigate("EventsScreen", {
            user_id: user_id
        });
    };

    const handleParticipantsPress = (event: EventRecord) => {
        navigation.navigate("InvitationsScreen", {
            event_id: event.event_id ?? "None",
            event_name: event.title ?? "None",
            isOrganizer: event.organizer_id === user_id,
            user_id: user_id

        });
    };

    const handleLocationPress = (event: EventRecord) => {
        navigation.navigate("LocationScreen", {
            event_id: event.event_id ?? "None",
            event_name: event.title ?? "None",
            isOrganizer: event.organizer_id === user_id,
            user_id: user_id

        });
    };
    const handleToDoPress = (event: EventRecord) => {
        navigation.navigate("ToDoScreen", {
            event_id: event.event_id ?? "None",
            event_name: event.title ?? "None",
            isOrganizer: event.organizer_id === user_id,
            user_id: user_id

        });
    };

    /**
     * handleCreateEvent()
     *
     * Opens EventsScreen directly in event creation mode.
     *
     * @returns void
     */
    const handleCreateEvent = (): void => {
        navigation.navigate("EventsScreen",
            {
                user_id: user_id,
                addEvent: true
            });
    };

    return (
        <View style={appStyles.container}>

            <Calendar
                key={selectedDate.substring(0, 7)}
                current={selectedDate}
                onDayPress={handleDayPress}
                onMonthChange={handleMonthChange}
                markingType="period"
                markedDates={markedDates}
                theme={{
                    todayTextColor: "#CC5500",

                    arrowColor: "#275640"
                }}
                renderHeader={(month) => (
                    <View style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 10
                    }}>
                        <Text style={appStyles.sectionTitle}>
                            {month.toString("MMMM")}
                        </Text>

                        <Pressable
                            onPress={handleTodayPress}
                        >
                            <Ionicons
                                name="reload-outline"
                                size={22}
                                color="#275640"
                            />
                        </Pressable>
                    </View>
                )}

            />
            <View style={appStyles.buttonRow}>
                <Text style={appStyles.sectionTitle}>
                    My Events for {selectedDate}
                </Text>
                <Pressable
                    style={appStyles.listButton}
                    onPress={handleListPress}
                >
                    <Text style={appStyles.todayButtonText}>
                        List
                    </Text>
                </Pressable>
            </View>
            <FlatList
                style={appStyles.eventScroll}
                data={selectedEvents}
                keyExtractor={(item) => item.event_id}
                contentContainerStyle={appStyles.eventList}
                ListEmptyComponent={
                    <Text style={appStyles.emptyText}>
                        Just click a date will ya??  I can do something, really?!!?!
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={appStyles.eventCard}>

                        <Pressable
                            style={appStyles.eventContent}
                            onPress={() => handleEventPress(item)}
                        >
                            <View style={appStyles.titleRow}>
                                <Text style={appStyles.eventTitle}>
                                    {item.title}
                                </Text>

                                <Pressable
                                    style={appStyles.eventActionButton}
                                    onPress={() => handleLocationPress(item)}
                                    accessibilityLabel="Location "
                                >
                                    <Ionicons
                                        name="location-outline"
                                        size={appStyles.icon.height}
                                        color={appStyles.icon.color}
                                    />
                                </Pressable>
                            </View>
                            <Text style={appStyles.eventDetail}>
                                Organized by {testUsers.find((user) => user.user_id === item.organizer_id)?.nickname}
                            </Text>
                            <Text style={appStyles.eventActionText}>
                                {item.location_name}
                            </Text>

                            <View style={appStyles.titleRow}>
                                <Text style={appStyles.eventTitle}>
                                    {DateUtils.dateToString(item.start_date)}
                                </Text>
                                <Text style={appStyles.eventTitle}>
                                    {DateUtils.dateToString(item.end_date)}
                                </Text>
                            </View>
                        </Pressable>

                        <View style={appStyles.eventActions}>

                            <Pressable
                                style={appStyles.eventActionButton}
                                onPress={() => handleParticipantsPress(item)}
                                accessibilityLabel="Participants"
                            >
                                <Ionicons
                                    name="people-outline"
                                    size={appStyles.icon.height}
                                    color={appStyles.icon.color}
                               />
                                <Text style={appStyles.eventActionText}>
                                    {testInvitations.filter((invitation) => invitation.event_id === item.event_id && invitation.organizer_id === item.organizer_id && invitation.rsvp_status === 2).length} RSVPed
                                </Text>
                            </Pressable>

                            <Pressable
                                style={appStyles.eventActionButton}
                                onPress={() => handleExpensePress(item)}
                                accessibilityLabel="Expenses"
                            >
                                <Ionicons
                                    name="cash-outline"
                                    size={appStyles.icon.height}
                                    color={appStyles.icon.color}
                                />
                                <Text style={appStyles.eventActionText}>
                                    Expenses
                                </Text>
                            </Pressable>

                            <Pressable
                                style={appStyles.eventActionButton}
                                onPress={() => handleToDoPress(item)}
                                accessibilityLabel="ToDo"
                            >
                                <Ionicons
                                    name="checkbox-outline"
                                    size={appStyles.icon.height}
                                    color={appStyles.icon.color}
                                />
                                <Text style={appStyles.eventActionText}>
                                    ToDo
                                </Text>
                            </Pressable>


                            <Pressable
                                style={appStyles.eventActionButton}
                                onPress={() => handleChoresPress(item)}
                                accessibilityLabel="Chores"
                            >
                                <Ionicons
                                    name="restaurant-outline"
                                    size={appStyles.icon.height}
                                    color={appStyles.icon.color}
                                />
                                <Text style={appStyles.eventActionText}>
                                    Chores
                                </Text>
                            </Pressable>



                        </View>
                    </View>
                )}
            />

            <Pressable
                style={appStyles.createButton}
                onPress={handleCreateEvent}
            >
                <Text style={appStyles.createButtonText}>
                    Create Event
                </Text>
            </Pressable>

        </View>
    );
};


export default CalendarScreen;
