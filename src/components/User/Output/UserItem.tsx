/**
 * File: UserItem.tsx
 * Project: BonFirio
 * Location: components/User/Output/
 *
 * Description:
 * Displays an individual user record in a card
 * compatible with the reusable CardDeck component.
 *
 * Features:
 * - Displays a user profile icon.
 * - Displays the user's full name.
 * - Displays the user's nickname.
 * - Displays email address and phone number.
 * - Supports selecting a user for modification.
 * - Supports deleting a user.
 * - Delegates database operations to the parent component.
 *
 * Props:
 * - user: User record to display.
 * - onPress: Optional callback for selecting a user.
 * - onDelete: Optional callback for deleting a user.
 */

import React from "react";

import {
    View,
    Text,
    Pressable
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import styles from "../../../constants/ExpenseItem";

import type { UserRecord } from "@/model/dbSchema";

/**
 * UserItemProps
 *
 * Defines the properties and callback functions
 * required to display an individual user record.
 */
interface UserItemProps
{
    user: UserRecord;
    onPress?: () => void;
    onDelete?: () => void;
}

/**
 * UserItem
 *
 * Displays user demographic and contact information
 * with controls for selecting and deleting the user.
 *
 * @param props User item properties.
 * @returns React Native user card component.
 */
const UserItem = ({
    user,
    onPress,
    onDelete
}: UserItemProps) =>
{
    const fullName =
        `${user.first_name} ${user.last_name}`;

    /**
     * handlePress
     *
     * Notifies the parent component that the
     * user has been selected for modification.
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
     * handleDelete
     *
     * Notifies the parent component that the
     * user has been selected for deletion.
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
                styles.horizontalContainer
            ]}
            onPress={handlePress}
        >

            {/* User profile icon */}

            <View
                style={{
                    padding: 8,
                    alignItems: "center"
                }}
            >
                <Ionicons
                    name="person-circle-outline"
                    size={48}
                    color="#275640"
                />
            </View>

            {/* User information */}

            <View style={styles.descriptionField}>

                <Text
                    style={[
                        styles.description,
                        styles.horizontalValue
                    ]}
                >
                    {fullName}
                </Text>

                <Text style={styles.description}>
                    Nickname: {user.nickname}
                </Text>

                <Text style={styles.description}>
                    {user.email}
                </Text>

                <Text style={styles.description}>
                    {user.phone ?? "No phone number"}
                </Text>

            </View>

            {/* Delete user button */}

            <Pressable
                style={styles.deleteButton}
                onPress={(event) =>
                {
                    event.stopPropagation();
                    handleDelete();
                }}
                accessibilityLabel="Delete User"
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

export default UserItem;