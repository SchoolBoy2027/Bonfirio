/**
 * File: UsersScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages user records using the
 * reusable CardDeck and FormBuilder components.
 *
 * Features:
 * - Displays users in a scrollable card list.
 * - Supports manual user creation for testing.
 * - Supports contact-based user creation.
 * - Supports modification of existing users.
 * - Supports deletion with confirmation.
 * - Delegates card generation to UserList.
 * - Delegates form rendering to UserForm.
 * - Uses Firebase for persistent user records.
 *
 * Database:
 * UsersAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";

import {
    Alert,
    Pressable,
    Text,
    View,
   ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ContactsWrapper from "@/components/lib/ContactsWrapper";
import CardDeck from "@/components/lib/CardDeck";

import UserList from "@/components/User/Output/UserList";
import UserForm from "@/components/User/Manage/UserForm";

import UsersAPI from "../API/UsersAPI";

import appStyles from "@/constants/appStyles";

import type { UserRecord } from "@/model/dbSchema";

/**
 * UsersScreen
 *
 * Displays and manages user records using Firebase.
 *
 * Supports manual user creation, contact-based
 * user creation, modification, and deletion.
 *
 * @returns React Native users screen component.
 */
const UsersScreen = () =>
{
    const [users, setUsers] =
        useState<UserRecord[]>([]);

    const [selectedUser, setSelectedUser] =
        useState<UserRecord | undefined>(undefined);

    const [contactValues, setContactValues] =
        useState<Record<string, string> | undefined>(undefined);

    const [showForm, setShowForm] =
        useState<boolean>(false);

    /**
     * Loads user records when the screen
     * is initially displayed.
     */
    useEffect(() =>
    {
        loadUsers();
    }, []);

    /**
     * loadUsers
     *
     * Loads user records from Firebase through UsersAPI.
     *
     * @returns Promise<void>
     */
    const loadUsers = async (): Promise<void> =>
    {
        let userData: UserRecord[] = [];

        try
        {
            userData =
                await UsersAPI.getUsers() as unknown as UserRecord[];

            setUsers(userData);

            console.log("Users Loaded:", userData.length);
        }
        catch (error)
        {
            console.error("Error loading users:", error);

            Alert.alert(
                "Error",
                "Unable to load users."
            );
        }
    };

    /**
     * getUser
     *
     * Retrieves a user record from the currently
     * loaded user collection.
     *
     * @param userId User identifier.
     * @returns Matching user record or undefined.
     */
    const getUser = (
        userId: string
    ): UserRecord | undefined =>
    {
        const user = users.find((record) =>
        {
            return record.user_id === userId;
        });

        return user;
    };

    /**
     * handleUserPress
     *
     * Selects an existing user and opens UserForm
     * for modification.
     *
     * @param userId User identifier.
     * @returns void
     */
    const handleUserPress = (userId: string): void =>
    {
        const user = getUser(userId);

        if (user)
        {
            setContactValues(undefined);
            setSelectedUser(user);
            setShowForm(true);
        }
    };

    /**
     * handleAddUser
     *
     * Opens an empty UserForm for manual user
     * creation during application testing.
     *
     * @returns void
     */
    const handleAddUser = (): void =>
    {
        setSelectedUser(undefined);
        setContactValues(undefined);
        setShowForm(true);
    };

    /**
     * handleContactSelected
     *
     * Initializes UserForm using information
     * retrieved from a selected device contact.
     *
     * @param values Contact-derived form values.
     * @returns void
     */
    const handleContactSelected = (
        values: Record<string, string>
    ): void =>
    {
        setSelectedUser(undefined);
        setContactValues(values);
        setShowForm(true);
    };

    /**
     * handleAddFromContacts
     *
     * Requests access to the device contact list
     * and allows the user to select a contact.
     *
     * Selected contact information is passed to
     * handleContactSelected to initialize UserForm.
     *
     * @returns Promise<void>
     */
    const handleAddFromContacts = async (): Promise<void> =>
    {
        try
        {
            const contact = await ContactsWrapper.selectContact();

            if (contact)
            {
                const selectedContact: Record<string, string> =
                {
                    first_name: contact.firstName || "",
                    last_name: contact.lastName || "",
                    nickname: contact.nickname || contact.firstName || "",
                    email: contact.emails?.[0]?.email || "",
                    phone: contact.phoneNumbers?.[0]?.number || ""
                };

                handleContactSelected(selectedContact);
            }
        }
        catch (error)
        {
            console.error("Error accessing contacts:", error);

            Alert.alert(
                "Error",
                "Unable to access device contacts."
            );
        }
    };

    /**
     * handleCancel
     *
     * Closes UserForm and clears the selected
     * user and imported contact information.
     *
     * @returns void
     */
    const handleCancel = (): void =>
    {
        setSelectedUser(undefined);
        setContactValues(undefined);
        setShowForm(false);
    };

    /**
     * handleSubmit
     *
     * Creates or updates a user record using
     * validated values supplied by UserForm.
     *
     * Supports manual entry, imported contacts,
     * and modification of existing users.
     *
     * @param values Validated user form values.
     * @returns Promise<void>
     */
    const handleSubmit = async (
        values: Record<string, string>
    ): Promise<void> =>
    {
        const userValues =
        {
            first_name: values.first_name,
            last_name: values.last_name,
            nickname: values.nickname,
            email: values.email,
            phone: values.phone || null
        };

        try
        {
            if (selectedUser)
            {
                await UsersAPI.updateUser(
                    selectedUser.user_id,
                    userValues
                );
            }
            else
            {
                const newUserValues =
                {
                    ...userValues,
                    auth_id: null
                };

                await UsersAPI.createUser(newUserValues);
            }

            await loadUsers();
            handleCancel();
        }
        catch (error)
        {
            console.error("Error saving user:", error);

            Alert.alert(
                "Error",
                "Unable to save user."
            );
        }
    };

    /**
     * deleteUser
     *
     * Deletes the specified user record using Firebase.
     *
     * @param userId User identifier.
     * @returns Promise<void>
     */
    const deleteUser = async (
        userId: string
    ): Promise<void> =>
    {
        try
        {
            await UsersAPI.deleteUser(userId);

            Alert.alert(
                "Success",
                "User deleted from your life, but they didn't die!"
            );

            await loadUsers();
            handleCancel();
        }
        catch (error)
        {
            console.error("Error deleting user:", error);

            Alert.alert(
                "Error",
                "Unable to delete user."
            );
        }
    };

    /**
     * handleDelete
     *
     * Requests confirmation before deleting
     * the specified user record.
     *
     * @param userId User identifier.
     * @returns Promise<void>
     */
    const handleDelete = async (
        userId: string
    ): Promise<void> =>
    {
        const user = getUser(userId);

        if (user)
        {
            Alert.alert(
                "You sure about this?",
                `Delete ${user.first_name} ${user.last_name}?`,
                [
                    {
                        text: "Cancel",
                        style: "cancel"
                    },
                    {
                        text: "Delete",
                        style: "destructive",
                        onPress: () =>
                        {
                            deleteUser(userId);
                        }
                    }
                ]
            );
        }
    };

    /**
     * Generates user cards for CardDeck.
     *
     * Sorting and card generation are handled
     * by UserList.
     */
    const cards = UserList(
    {
        users: users,
        onCardPress: handleUserPress,
        onDelete: handleDelete
    });

    // TODO: Restrict manual user creation to
    // application testing.

    // TODO: Prevent duplicate user records
    // using the registered email address.

    // TODO: Check associated events, invitations,
    // expenses, chores, and ToDos before deleting
    // an existing user record.

    // TODO: Implement user management permissions.

    return (
        <View style={appStyles.container}>
               <View style={appStyles.titleRow}>
                <Text style={appStyles.sectionTitle}>
                    Bonfire Buddy List
                </Text>
                 <Pressable
                    onPress={handleCancel}
                    style={appStyles.cancelX}
                    accessibilityLabel="Cancel"
                >
                    <Ionicons
                        name="close"
                        size={36}
                        color="#275640"
                    />
                    </Pressable>
            </View>
            {showForm && (
                <ScrollView>
                    <UserForm
                        user={selectedUser}
                        contactValues={contactValues}
                        onSubmit={handleSubmit}
                        onDelete={handleDelete}
                    />

 
                </ScrollView>
            )}  

            {!showForm && (
                <>
                    {cards.length > 0 && (
                        <CardDeck
                            cards={cards}
                            listStyle={true}
                        />
                    )}

                    {cards.length === 0 && (
                        <Text style={appStyles.emptyText}>
                            No users found.
                        </Text>
                    )}

                    {/* Manual user creation for testing */}

                    <Pressable
                        style={appStyles.createButton}
                        onPress={handleAddUser}
                    >
                        <Text style={appStyles.createButtonText}>
                            Add User
                        </Text>
                    </Pressable>

                    {/* User creation from device contacts */}

                    <Pressable
                        style={appStyles.createButton}
                        onPress={handleAddFromContacts}
                    >
                        <Text style={appStyles.createButtonText}>
                            Add from Contacts
                        </Text>
                    </Pressable>
                </>
            )}

        </View>
    );
};

export default UsersScreen;