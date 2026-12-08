/**
 * File: ChoreItem.tsx
 * Project: BonFirio
 * Location: components/Chore/Output/
 *
 * Description:
 * Displays an individual chore record within a card.
 * Provides controls for modifying, completing,
 * and deleting a chore record.
 *
 * Features:
 * - Displays chore title and description.
 * - Displays assigned user and due date.
 * - Displays completion checkbox on the right.
 * - Displays delete icon on the far right.
 * - Supports horizontal card layout.
 * - Delegates record operations through callbacks.
 *
 * Props:
 * - chore: Chore record to display.
 * - assignedUserName: Name of the assigned user.
 * - onPress: Callback for selecting the record.
 * - onComplete: Callback for changing completion status.
 * - onDelete: Callback for deleting the record.
 * - horizontal: Enables horizontal card layout.
 */

import React from "react";

import {
    View,
    Text,
    Pressable
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import DateUtils from "../../lib/DateUtils";

import styles from "../../../constants/ExpenseItem";

import type { EventChoreRecord } from "@/model/dbSchema";

/**
 * ChoreItemProps
 *
 * Defines the properties and callback functions
 * required to display an individual chore record.
 */
interface ChoreItemProps
{
    chore: EventChoreRecord;
    assignedUserName?: string;
    onPress?: () => void;
    onComplete?: (isDone: boolean) => void;
    onDelete?: () => void;
    horizontal?: boolean;
}

/**
 * ChoreItem
 *
 * Renders an individual chore record with its title,
 * description, assigned user, due date, and
 * completion status.
 *
 * Completion status is derived directly from
 * the isDone property of the chore record.
 *
 * @param props Chore item properties.
 * @returns React Native chore card component.
 */
const ChoreItem = ({
    chore,
    assignedUserName = "Unassigned",
    onPress,
    onComplete,
    onDelete,
    horizontal = true
}: ChoreItemProps) =>
{
    let completeIcon:
        "checkbox-outline" | "square-outline" =
        "square-outline";

    if (chore.isDone)
    {
        completeIcon = "checkbox-outline";
    }

    const dueDate =
        DateUtils.dateToString(chore.due_date) ||
        "Not scheduled";

    /**
     * handlePress
     *
     * Notifies the parent component that the
     * chore record has been selected.
     *
     * @returns void
     */
    const handlePress = (): void =>
    {
        if (onPress)
        {
            onPress();
        }
    };

    /**
     * handleComplete
     *
     * Requests a change to the completion status
     * of the current chore record.
     *
     * The parent component is responsible for
     * updating the record.
     *
     * @returns void
     */
    const handleComplete = (): void =>
    {
        if (onComplete)
        {
            onComplete(!chore.isDone);
        }
    };

    /**
     * handleDelete
     *
     * Requests deletion of the current chore record.
     *
     * @returns void
     */
    const handleDelete = (): void =>
    {
        if (onDelete)
        {
            onDelete();
        }
    };

    return (
        <Pressable
            style={[
                styles.container,
                horizontal && styles.horizontalContainer
            ]}
            onPress={handlePress}
        >

            {/* Due date */}

            <View
                style={[
                    horizontal && styles.dateField
                ]}
            >
                <Text>Due Date</Text>

                <Text style={styles.horizontalValue}>
                    {dueDate}
                </Text>
            </View>

            {/* Chore information */}

            <View style={styles.descriptionField}>

                <Text>Chore</Text>

                <Text
                    style={[
                        styles.description,
                        styles.horizontalValue
                    ]}
                >
                    {chore.title}
                </Text>

                <Text style={styles.description}>
                    {chore.description ?? ""}
                </Text>

                <Text style={styles.description}>
                    Lucky Person: {assignedUserName}
                </Text>

            </View>

            {/* Completion checkbox */}

            <Pressable
                onPress={(event) =>
                {
                    event.stopPropagation();
                    handleComplete();
                }}
                accessibilityRole="checkbox"
                accessibilityLabel="Completed"
                accessibilityState={{
                    checked: chore.isDone
                }}
                style={{
                    padding: 8,
                    alignItems: "center"
                }}
            >
                <Ionicons
                    name={completeIcon}
                    size={28}
                    color="#275640"
                />

                <Text>Done</Text>

            </Pressable>

            {/* Delete control */}

            <Pressable
                style={styles.deleteButton}
                onPress={(event) =>
                {
                    event.stopPropagation();
                    handleDelete();
                }}
                accessibilityLabel="Delete Chore"
            >
                <Ionicons
                    name="trash-outline"
                    size={24}
                    color="#e22727"
                />
            </Pressable>

        </Pressable>
    );
};

export default ChoreItem;