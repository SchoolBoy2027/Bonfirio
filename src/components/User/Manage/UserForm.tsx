/**
 * File: UserForm.tsx
 * Project: BonFirio
 * Location: components/User/Manage/
 *
 * Description:
 * Provides the form interface for creating, updating,
 * and deleting user records.
 *
 * Supports manual user entry, contact-based user
 * creation, and modification of existing users.
 *
 * Features:
 * - Supports manual user creation for testing.
 * - Supports initial values from device contacts.
 * - Supports modification of existing user records.
 * - Supports deletion of existing user records.
 * - Delegates form generation to UserFormBuilder.
 * - Delegates database operations to the parent screen.
 *
 * Props:
 * - user: Optional existing user record.
 * - contactValues: Optional contact-derived form values.
 * - onSubmit: Callback for validated form values.
 * - onDelete: Callback for deleting an existing user.
 */

import React from "react";

import {
    Pressable,
    Text,
    View
} from "react-native";

import UserFormBuilder from "./UserFormBuilder";

import type { UserRecord } from "@/model/dbSchema";

/**
 * UserFormProps
 *
 * Defines the properties and callback functions
 * required to create, update, or delete user records.
 */
interface UserFormProps
{
    user?: UserRecord;
    contactValues?: Record<string, string>;
    onSubmit?: (values: Record<string, string>) => void;
    onDelete?: (userId: string) => void;
}

/**
 * UserForm
 *
 * Initializes user form values based on an existing
 * user record, imported contact information, or
 * empty values for manual user creation.
 *
 * Existing user records take precedence over
 * imported contact information.
 *
 * @param props User form properties.
 * @returns React Native user form component.
 */
const UserForm = ({
    user,
    contactValues,
    onSubmit,
    onDelete
}: UserFormProps) =>
{
    let initialValues: Record<string, string> =
    {
        user_id: "",
        auth_id: "",
        first_name: "",
        last_name: "",
        nickname: "",
        email: "",
        phone: ""
    };

    let submitButtonText = "Add User";

    /*
     * Initialize form values using information
     * imported from the device contact list.
     */
    if (contactValues)
    {
        initialValues =
        {
            ...initialValues,
            first_name: contactValues.first_name ?? "",
            last_name: contactValues.last_name ?? "",
            nickname: contactValues.nickname ?? "",
            email: contactValues.email ?? "",
            phone: contactValues.phone ?? ""
        };
    }

    /*
     * Initialize form values using an existing
     * user record when modifying a user.
     */
    if (user)
    {
        initialValues =
        {
            user_id: user.user_id,
            auth_id: user.auth_id ?? "",
            first_name: user.first_name,
            last_name: user.last_name,
            nickname: user.nickname,
            email: user.email,
            phone: user.phone ?? ""
        };

        submitButtonText = "Update User";
    }

    /**
     * handleSubmit
     *
     * Passes validated form values to the parent
     * component for creating or updating a user.
     *
     * @param values Validated user form values.
     * @returns void
     */
    const handleSubmit = (
        values: Record<string, string>
    ): void =>
    {
        if (onSubmit)
        {
            onSubmit(values);
        }
    };

    /**
     * handleDelete
     *
     * Passes the existing user identifier to
     * the parent component for deletion.
     *
     * @returns void
     */
    const handleDelete = (): void =>
    {
        if (user && onDelete)
        {
            onDelete(user.user_id);
        }
    };

    return (
        <View>

            <UserFormBuilder
                initialValues={initialValues}
                submitButtonText={submitButtonText}
                onSubmit={handleSubmit}
            />

            {user && (
                <Pressable
                    onPress={handleDelete}
                    style={{
                        backgroundColor: "#B22222",
                        padding: 12,
                        margin: 10,
                        borderRadius: 5,
                        alignItems: "center"
                    }}
                >
                    <Text
                        style={{
                            color: "#FFFFFF",
                            fontSize: 16
                        }}
                    >
                        Delete User
                    </Text>

                </Pressable>
            )}

        </View>
    );
};

export default UserForm;