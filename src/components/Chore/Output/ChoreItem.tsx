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


import {
    Pressable,
    Text,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import DateUtils from "../../lib/DateUtils";

import appStyles from "../../../constants/appStyles";

import type { EventChoreRecord } from "@/model/dbSchema";

/**
 * ChoreItemProps
 *
 * Defines the properties and callback functions
 * required to display an individual chore record.
 */
interface ChoreItemProps {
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
}: ChoreItemProps) => {
    let completeIcon:
        "checkbox-outline" | "square-outline" =
        "square-outline";

    if (chore.isDone) {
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
    const handlePress = (): void => {
        if (onPress) {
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
    const handleComplete = (): void => {
        if (onComplete) {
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
    const handleDelete = (): void => {
        if (onDelete) {
            onDelete();
        }
    };

    return (
        <View style={appStyles.Card}>
            <View style={appStyles.CardTitleRow}>
                <Text style={appStyles.CardTitle}>
                    Lucky Person: {assignedUserName}
                </Text>
                {/* Completion checkbox */}

                <Pressable
                    onPress={(event) => {
                        event.stopPropagation();
                        handleComplete();
                    }}
                    accessibilityRole="checkbox"
                    accessibilityLabel="Completed"
                    accessibilityState={{
                        checked: chore.isDone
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
                    {chore.title}
                </Text>

            <Pressable
                style={horizontal && appStyles.horizontalContainer}
                onPress={handlePress}
            >
                {/* Due date */}

                <View
                    style={[
                        horizontal && appStyles.dateField
                    ]}
                >
                    <Text>Do Date</Text>
                    <Text style={appStyles.horizontalValue}>
                        {dueDate}
                    </Text>
                </View>

                {/* Chore information */}

                <View style={appStyles.descriptionField}>
                    <Text style={appStyles.CardDetail}>
                        {chore.description ?? "Figure it out"}
                    </Text>
                </View>


                {/* Delete control */}

                <Pressable
                    style={appStyles.deleteButton}
                    onPress={(event) => {
                        event.stopPropagation();
                        handleDelete();
                    }}
                    accessibilityLabel="Delete Chore"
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

export default ChoreItem;