/**
 * File: EventItem.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays an individual event record.
 *
 * Features:
 * - Displays event title and description.
 * - Displays event start and end dates.
 * - Displays organizer and location information.
 * - Provides event selection, editing, and deletion callbacks.
 * - Provides access to associated event activities.
 * - Uses DateUtils for date formatting.
 */

import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import DateUtils from "../../lib/DateUtils";
import appStyles from "@/constants/appStyles";
import type { EventRecord } from "@/model/dbSchema";

/**
 * EventItemProps
 *
 * @property event - Event record to display.
 * @property organizerName - Display name of the event organizer.
 * @property participantCount - Number of confirmed participants.
 * @property onPress - Event selection callback.
 * @property onLocation - Event location callback.
 * @property onInvitations - Event invitations callback.
 * @property onExpenses - Event expenses callback.
 * @property onChores - Event chores callback.
 * @property onToDos - Event to-do callback.
 * @property onEdit - Event editing callback.
 * @property onDelete - Event deletion callback.
 */
interface EventItemProps
{
    event: EventRecord;
    organizerName?: string;
    participantCount?: number;
    onPress?: () => void;
    onLocation?: () => void;
    onInvitations?: () => void;
    onExpenses?: () => void;
    onChores?: () => void;
    onToDos?: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
}

/**
 * EventItem
 *
 * Displays an event record and provides access to
 * associated event activities through parent callbacks.
 *
 * @param props Event item properties.
 * @returns React Native event item component.
 */
const EventItem = ({
    event,
    organizerName = "",
    participantCount = 0,
    onPress,
    onLocation,
    onInvitations,
    onExpenses,
    onChores,
    onToDos,
    onEdit,
    onDelete
}: EventItemProps) =>
{
    return (
        <View style={appStyles.eventCard}>

            <Pressable
                style={appStyles.eventContent}
                onPress={onPress}
            >
                <View style={appStyles.titleRow}>
                    <Text style={appStyles.eventTitle}>
                        {event.title}
                    </Text>

                    <View style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 12
                    }}>
                        {/* Edit button */}
                        <Pressable
                            onPress={(pressEvent) =>
                            {
                                pressEvent.stopPropagation();

                                if (onEdit)
                                {
                                    onEdit();
                                }
                            }}
                        >
                            <Ionicons
                                name="create-outline"
                                size={24}
                                color={appStyles.icon.color}
                            />
                        </Pressable>

                        {/* Delete button */}
                        <Pressable
                            onPress={(pressEvent) =>
                            {
                                pressEvent.stopPropagation();

                                if (onDelete)
                                {
                                    onDelete();
                                }
                            }}
                        >
                            <Ionicons
                                name="trash-outline"
                                size={24}
                                color={appStyles.deleteIcon.color}
                            />
                        </Pressable>
                        {/* Location */}
                        <Pressable
                            style={appStyles.titleRow}
                            onPress={(pressEvent) =>
                            {
                                pressEvent.stopPropagation();

                                if (onLocation)
                                {
                                    onLocation();
                                }
                            }}
                        >
                            <Ionicons
                                name="location-outline"
                                size={24}
                                color={appStyles.icon.color}
                            />

                        </Pressable>

                    </View>
                </View>

                <Text style={appStyles.eventDetail}>
                    {event.description ?? ""}
                </Text>

                <Text style={appStyles.eventDetail}>
                    Organized by {organizerName} 
                </Text>

                <Text style={appStyles.eventDetail}>
                    at {event.location_name ?? "Not specified"}
                </Text>

                <View style={appStyles.titleRow}>
                    <Text style={appStyles.eventTitle}>
                        {DateUtils.dateToString(event.start_date)}
                    </Text>
                    <Text style={appStyles.eventTitle}>
                        {DateUtils.dateToString(event.end_date)}
                    </Text>
                </View>

            </Pressable>

            <View style={appStyles.eventActions}>

                {/* Invitations */}
                <Pressable onPress={onInvitations}>
                    <Ionicons
                        name="people-outline"
                        size={24}
                        color={appStyles.icon.color}
                    />

                    <Text style={appStyles.eventDetail}>
                        {participantCount} RSVPed
                    </Text>
                </Pressable>

                {/* Expenses */}
                <Pressable onPress={onExpenses}>
                    <Ionicons
                        name="cash-outline"
                        size={24}
                        color={appStyles.icon.color}
                    />
                    <Text style={appStyles.eventActionText}>
                        Expenses
                    </Text>
                </Pressable>

                {/* To-Dos */}
                <Pressable onPress={onToDos}>
                    <Ionicons
                        name="checkbox-outline"
                        size={24}
                        color={appStyles.icon.color}
                    />
                    <Text style={appStyles.eventActionText}>
                        ToDo
                    </Text>
                </Pressable>

                {/* Chores */}
                <Pressable onPress={onChores}>
                    <Ionicons
                        name="restaurant-outline"
                        size={24}
                        color={appStyles.icon.color}
                    />
                    <Text style={appStyles.eventActionText}>
                        Chores
                    </Text>
                </Pressable>

            </View>

        </View>
    );
};

export default EventItem;