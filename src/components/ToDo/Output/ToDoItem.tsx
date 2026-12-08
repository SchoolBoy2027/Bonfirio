/**
 * File: ToDoItem.tsx
 * Project: BonFirio
 * Location: components/ToDo/Output/
 *
 * Description:
 * Displays an individual ToDo record within a card.
 * Provides controls for modifying, completing,
 * and deleting a ToDo record.
 *
 * Features:
 * - Displays task name and description.
 * - Displays assigned user and due date.
 * - Displays completion checkbox on the left.
 * - Displays delete icon on the right.
 * - Supports horizontal card layout.
 * - Delegates record operations through callbacks.
 *
 * Props:
 * - todo: ToDo record to display.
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

import type { ToDoRecord } from "@/model/dbSchema";

/**
 * ToDoItemProps
 *
 * Defines the properties and callback functions
 * required to display an individual ToDo record.
 */
interface ToDoItemProps
{
    todo: ToDoRecord;
    onPress?: () => void;
    onComplete?: (isDone: boolean) => void;
    onDelete?: () => void;
    horizontal?: boolean;
}

/**
 * ToDoItem
 *
 * Renders an individual ToDo record with its task,
 * description, assigned user, due date, and
 * completion status.
 *
 * Completion status is derived directly from
 * the isDone property of the ToDo record.
 *
 * @param props ToDo item properties.
 * @returns React Native ToDo card component.
 */
const ToDoItem = ({
    todo,
    onPress,
    onComplete,
    onDelete,
    horizontal = true
}: ToDoItemProps) =>
{
    let completeIcon:
        "checkbox-outline" | "square-outline" =
        "square-outline";

    if (todo.isDone)
    {
        completeIcon = "checkbox-outline";
    }

    const dueDate =
        DateUtils.dateToString(todo.dueDate) ||
        "Not scheduled";

    const assignedUser =
        todo.user_name || "Unassigned";

    /**
     * handlePress
     *
     * Notifies the parent component that the
     * ToDo record has been selected.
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
     * of the current ToDo record.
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
            onComplete(!todo.isDone);
        }
    };

    /**
     * handleDelete
     *
     * Requests deletion of the current ToDo record.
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
                    checked: todo.isDone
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

            {/* Task information */}

            <View style={styles.descriptionField}>

                <Text>Task</Text>

                <Text
                    style={[
                        styles.description,
                        styles.horizontalValue
                    ]}
                >
                    {todo.task}
                </Text>

                <Text style={styles.description}>
                    {todo.description}
                </Text>

                <Text style={styles.description}>
                    Lucky Person: {assignedUser}
                </Text>

            </View>

            {/* Delete control */}

            <Pressable
                style={styles.deleteButton}
                onPress={(event) =>
                {
                    event.stopPropagation();
                    handleDelete();
                }}
                accessibilityLabel="Delete ToDo"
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

export default ToDoItem;