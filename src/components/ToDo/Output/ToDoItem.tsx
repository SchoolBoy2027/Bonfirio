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

import appStyles from "../../../constants/appStyles";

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
        <View style={appStyles.Card}>
            <View style={appStyles.CardTitleRow}>
            <Text style={appStyles.CardTitle}>
                    Lucky Person: {assignedUser}
                </Text>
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
                    style={appStyles.checkBox}
                >
                    <Ionicons
                        name={completeIcon}
                        size={appStyles.icon.height}
                        color={appStyles.icon.color}
                    />

                    <Text>Done</Text>

                </Pressable>
            </View>
            <Text style={[appStyles.CardTitle,{textAlign:"left"}]}>
                    {todo.task}
                </Text>
       <Pressable
            style={[
                horizontal && appStyles.horizontalContainer
            ]}
            onPress={handlePress}
        >

 

            {/* Due date */}

            <View
                style={[
                    horizontal && appStyles.dateField
                ]}
            >
                <Text>Done by Date</Text>

                <Text style={appStyles.horizontalValue}>
                    {dueDate}
                </Text>
            </View>

            {/* Task information */}

            <View style={appStyles.descriptionField}>

        
    

                <Text style={appStyles.description}>
                    {todo.description}
                </Text>


            </View>

            {/* Delete control */}

            <Pressable
                style={appStyles.deleteButton}
                onPress={(event) =>
                {
                    event.stopPropagation();
                    handleDelete();
                }}
                accessibilityLabel="Delete ToDo"
            >
                <Ionicons
                    name="trash-outline"
                    size={appStyles.deleteIcon.height}
                    color={appStyles.deleteIcon.color}
                />
            </Pressable>
        

        </Pressable>
        </View>
    );
};

export default ToDoItem;