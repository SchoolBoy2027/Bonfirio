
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

import { useState } from "react";
import {
    FlatList,
    Pressable,
    Text,
    View
} from "react-native";
import { calendarSelectedDate } from "../constants/styles";

import { Calendar, type DateData } from "react-native-calendars";

import { Ionicons } from "@expo/vector-icons";

import DateUtils from "@/components/lib/DateUtils";
import appStyles from "../constants/styles";
import { testEvents } from "../data/testData";
import { EventRecord } from "../model/dbSchema";

import type { CalendarScreenProps } from "../navigation/AppNavigator";



// Set to false when connecting to the database.
const useTestData: boolean = true;


const CalendarScreen = ({ navigation }: CalendarScreenProps) => {

    const [selectedDate, setSelectedDate] =
        useState<string>(DateUtils.currentDate());

    // Use local test data until database integration.
    const events: EventRecord[] = [];

    if (useTestData) {
        events.push(...testEvents);
    }

    // Build calendar event highlighting.
    const markedDates: Record<string, any> = {};

    events.forEach((event) => {
        if (event.startDateTime && event.endDateTime) {
            const current = DateUtils.copyDate(event.startDateTime);
            const end = event.endDateTime;

            while (
                !Number.isNaN(current.getTime()) &&
                !Number.isNaN(end.getTime()) &&
                DateUtils.dateToString(current) <= DateUtils.dateToString(end)
            ) {
                const date = DateUtils.dateToString(current);
                markedDates[date] = {
                    startingDay: date === DateUtils.dateToString(event.startDateTime),
                    endingDay: date === DateUtils.dateToString(event.endDateTime),
                    color: "#CC5500",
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
            selectedDate >= DateUtils.dateToString(event.startDateTime) &&
            selectedDate <= DateUtils.dateToString(event.endDateTime)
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

    const handleEventPress = (event: EventRecord) => {
        const eventId = event.id;

        //   console.log("Event Press:", eventId);

        /*     navigation.navigate("ExpensesScreen", {
                 event_id: eventId
             }); */
    };

    const handleExpensePress = (event: EventRecord) => {
        navigation.navigate("ExpensesScreen", {
            event_id: event.id,
            event_name:event.name ?? "None"
        });
    };

    const handleChoresPress = (event: EventRecord) => {
        navigation.navigate("ChoresScreen", {
            event_id: event.id,
            event_name:event.name ?? "None"
        });
    };

    const handleListPress = () => {
        navigation.navigate("EventsScreen", {
            user_id: "1"
        });
    };

    const handleParticipantsPress = (event: EventRecord) => {
        navigation.navigate("ParticipantsScreen", {
            event_id: event.id,
            event_name:event.name ?? "None"

        });
    };

    const handleLocationPress = (event: EventRecord) => {
        navigation.navigate("LocationScreen", {
            event_id: event.id,
            event_name:event.name ?? "None"

        });
    };
    const handleToDoPress = (event: EventRecord) => {
        navigation.navigate("ToDoScreen", {
            event_id: event.id,
            event_name:event.name ?? "None"

        });
    };

    const handleCreateEvent = () => {
        console.log("Create Event");
        // Navigate to Create Event screen later.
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
                keyExtractor={(item) => item.id}
                contentContainerStyle={appStyles.eventList}
                ListEmptyComponent={
                    <Text style={appStyles.emptyText}>
                        No events scheduled.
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
                                    {item.name}
                                </Text>

                                <Pressable
                                    style={appStyles.eventActionButton}
                                    onPress={() => handleLocationPress(item)}
                                    accessibilityLabel="Location "
                                >
                                    <Ionicons
                                        name="location-outline"
                                        size={24}
                                        color="#275640"
                                    />
                                    <Text style={appStyles.eventActionText}>
                                        {item.locationName}
                                    </Text>
                                </Pressable>
                            </View>
                            <Text style={appStyles.eventDetail}>
                                Organized by {item.organizerName}
                            </Text>

                            <View style={appStyles.titleRow}>
                                <Text style={appStyles.eventTitle}>
                                    {DateUtils.dateToString(item.startDateTime)}
                                </Text>
                                <Text style={appStyles.eventTitle}>
                                    {DateUtils.dateToString(item.endDateTime)}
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
                                    size={24}
                                    color="#275640"
                                />
                                <Text style={appStyles.eventActionText}>
                                    {item.participants} RSVPed
                                </Text>
                            </Pressable>

                            <Pressable
                                style={appStyles.eventActionButton}
                                onPress={() => handleExpensePress(item)}
                                accessibilityLabel="Expenses"
                            >
                                <Ionicons
                                    name="cash-outline"
                                    size={24}
                                    color="#275640"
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
                                    size={24}
                                    color="#275640"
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
                                    size={24}
                                    color="#275640"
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
                    + Create Event
                </Text>
            </Pressable>

        </View>
    );
};


export default CalendarScreen;
