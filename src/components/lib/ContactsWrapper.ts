/**
 * File: ContactsWrapper.ts
 * Location: components/lib/
 *
 * Description:
 * Provides a reusable interface for accessing
 * and selecting contacts from a mobile device.
 *
 * Features:
 * - Checks contact service availability.
 * - Checks existing contact permissions.
 * - Requests contact permissions.
 * - Retrieves device contacts.
 * - Displays the native contact picker.
 * - Supports Android and iOS.
 * - Handles cancellation of contact selection.
 *
 * Dependencies:
 * expo-contacts
 */

import * as Contacts from "expo-contacts/legacy";

/**
 * ContactsWrapper
 *
 * Provides application-independent access to
 * the device's native contact services.
 */
export default class ContactsWrapper
{
    /**
     * isAvailable
     *
     * Determines whether contact services are
     * available on the current device.
     *
     * @returns Promise<boolean>
     */
    public static async isAvailable(): Promise<boolean>
    {
        const available =
            await Contacts.isAvailableAsync();

        return available;
    }

    /**
     * hasPermission
     *
     * Checks whether permission to access
     * device contacts has already been granted.
     *
     * @returns Promise<boolean>
     */
    public static async hasPermission(): Promise<boolean>
    {
        const permission =
            await Contacts.getPermissionsAsync();

        return permission.granted;
    }

    /**
     * requestPermissions
     *
     * Requests permission to access device contacts
     * when permission has not already been granted.
     *
     * @returns Promise<boolean>
     */
    public static async requestPermissions(): Promise<boolean>
    {
        let authorized =
            await ContactsWrapper.hasPermission();

        if (!authorized)
        {
            const permission =
                await Contacts.requestPermissionsAsync();

            authorized = permission.granted;
        }

        return authorized;
    }

    /**
     * getContacts
     *
     * Retrieves contacts from the device.
     *
     * Requests permission when necessary.
     *
     * @returns Collection of existing device contacts.
     */
    public static async getContacts(): Promise<Contacts.ExistingContact[]>
    {
        let contacts: Contacts.ExistingContact[] = [];

        const available =
            await ContactsWrapper.isAvailable();

        if (!available)
        {
            throw new Error(
                "Contact services are not available."
            );
        }

        const authorized =
            await ContactsWrapper.requestPermissions();

        if (!authorized)
        {
            throw new Error(
                "Contact access permission was denied."
            );
        }

        const response =
            await Contacts.getContactsAsync(
            {
                fields:
                [
                    Contacts.Fields.FirstName,
                    Contacts.Fields.LastName,
                    Contacts.Fields.Nickname,
                    Contacts.Fields.Emails,
                    Contacts.Fields.PhoneNumbers
                ],
                sort: Contacts.SortTypes.LastName
            });

        contacts = response.data;

        return contacts;
    }

    /**
     * selectContact
     *
     * Displays the native device contact picker
     * and retrieves a single selected contact.
     *
     * Requests contact access permission when
     * necessary.
     *
     * Returns null when the user cancels
     * contact selection.
     *
     * @returns Selected existing contact or null.
     */
    public static async selectContact(): Promise<Contacts.ExistingContact | null>
    {
        let contact: Contacts.ExistingContact | null = null;

        const available =
            await ContactsWrapper.isAvailable();

        if (!available)
        {
            throw new Error(
                "Contact services are not available."
            );
        }

        const authorized =
            await ContactsWrapper.requestPermissions();

        if (!authorized)
        {
            throw new Error(
                "Contact access permission was denied."
            );
        }

        contact =
            await Contacts.presentContactPickerAsync();

        return contact;
    }
}