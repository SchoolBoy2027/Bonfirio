
import {
  Contact,
  ContactField,
  requestPermissionsAsync,
} from "expo-contacts";

/**
 * Requests permission and retrieves phone contacts.
 * @returns Contacts containing names and phone numbers.
 */
const getPhoneContacts = async () => {
  const { status } = await requestPermissionsAsync();

  if (status !== "granted") {
    return [];
  }

  const contacts = await Contact.getAllDetails([
    ContactField.FULL_NAME,
    ContactField.PHONES,
  ]);

  return contacts;
};

export default getPhoneContacts;
