/**
 * File: UserList.tsx
 * Project: BonFirio
 * Location: components/User/Output/
 *
 * Description:
 * Generates a collection of user cards from
 * the supplied user records.
 *
 * Features:
 * - Sorts users by last name and first name.
 * - Generates UserItem components for CardDeck.
 * - Supports selecting users for modification.
 * - Supports deleting user records.
 * - Preserves the original user collection.
 * - Delegates user operations through callbacks.
 *
 * Props:
 * - users: Collection of user records.
 * - onCardPress: Optional callback for selecting a user.
 * - onDelete: Optional callback for deleting a user.
 */

import React from "react";

import UserItem from "./UserItem";

import type { UserRecord } from "@/model/dbSchema";

/**
 * UserListProps
 *
 * Defines the properties and callback functions
 * required to generate user cards.
 */
interface UserListProps
{
    users: UserRecord[];
    onCardPress?: (userId: string) => void;
    onDelete?: (userId: string) => void;
}

/**
 * UserList
 *
 * Sorts the supplied user records and generates
 * a collection of user cards compatible with
 * the reusable CardDeck component.
 *
 * @param props User list properties.
 * @returns Collection of user card items.
 */
const UserList = ({
    users,
    onCardPress = () => {},
    onDelete = () => {}
}: UserListProps) =>
{
    /**
     * compareUsers
     *
     * Compares two user records alphabetically
     * by last name and then first name.
     *
     * @param firstUser First user record.
     * @param secondUser Second user record.
     * @returns Numeric sort comparison result.
     */
    const compareUsers = (
        firstUser: UserRecord,
        secondUser: UserRecord
    ): number =>
    {
        let result = firstUser.last_name.localeCompare(
            secondUser.last_name
        );

        if (result === 0)
        {
            result = firstUser.first_name.localeCompare(
                secondUser.first_name
            );
        }

        return result;
    };

    /*
     * Sort users without modifying the
     * original user collection.
     */
    const sortedUsers = [...users];

    sortedUsers.sort(compareUsers);

    /*
     * Generate user cards compatible with CardDeck.
     */
    const cards = sortedUsers.map((user) =>
    {
        return {
            id: user.user_id,
            item: (
                <UserItem
                    user={user}
                    onPress={() =>
                    {
                        onCardPress(user.user_id);
                    }}
                    onDelete={() =>
                    {
                        onDelete(user.user_id);
                    }}
                />
            )
        };
    });

    return cards;
};

export default UserList;