/**
 * File: InvitationItem.tsx
 * Project: BonFirio
 * Location: components/Invitation/Output/
 *
 * Description:
 * Displays an individual event invitation with
 * Going and Decline RSVP checkboxes and associated
 * event information.
 *
 * Features:
 * - Displays event name.
 * - Displays event start and end dates.
 * - Displays event location and address.
 * - Displays Going and Decline checkboxes.
 * - Positions both checkboxes on the left.
 * - Maintains mutually exclusive RSVP selections.
 * - Derives checkbox states from rsvp_status.
 * - Delegates RSVP updates to the parent component.
 *
 * RSVP Status:
 * - 1: Pending
 * - 2: Going
 * - 3: Declined
 *
 * Props:
 * - invitation: Invitation record to display.
 * - event_name: Associated event name.
 * - start_date: Event start date.
 * - end_date: Event end date.
 * - location_name: Event location name.
 * - address: Event location address.
 * - onRSVP: Required callback for changing RSVP status.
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

import type { InvitationRecord } from "@/model/dbSchema";

/**
 * InvitationItemProps
 *
 * Defines the properties and callback function
 * required to display an individual invitation
 * and its associated event information.
 */
interface InvitationItemProps
{
    invitation: InvitationRecord;
    event_name: string;
    start_date: Date;
    end_date: Date;
    location_name: string | null;
    address: string | null;
    onRSVP: (rsvpStatus: number) => void;
}

/**
 * InvitationItem
 *
 * Displays the event name, dates, location, and
 * RSVP checkboxes associated with an invitation.
 *
 * Checkbox states are determined directly from
 * the invitation's rsvp_status property.
 *
 * @param props Invitation item properties.
 * @returns React Native invitation card component.
 */
const InvitationItem = ({
    invitation,
    event_name,
    start_date,
    end_date,
    location_name,
    address,
    onRSVP
}: InvitationItemProps) =>
{
    let goingIcon:
        "checkbox-outline" | "square-outline" =
        "square-outline";

    let declineIcon:
        "checkbox-outline" | "square-outline" =
        "square-outline";

    if (invitation.rsvp_status === 2)
    {
        goingIcon = "checkbox-outline";
    }
    else if (invitation.rsvp_status === 3)
    {
        declineIcon = "checkbox-outline";
    }

    const startDate =
        DateUtils.dateToString(start_date);

    const endDate =
        DateUtils.dateToString(end_date);

    let locationName = location_name || "";

    if (!location_name && !address)
    {
        locationName = "Location not assigned";
    }

    /**
     * handleGoing
     *
     * Requests an RSVP status update indicating
     * that the invited user will attend the event.
     *
     * @returns void
     */
    const handleGoing = (): void =>
    {
        onRSVP(2);
    };

    /**
     * handleDecline
     *
     * Requests an RSVP status update indicating
     * that the invited user will not attend the event.
     *
     * @returns void
     */
    const handleDecline = (): void =>
    {
        onRSVP(3);
    };

    return (
        <View
            style={[
                styles.container,
                styles.horizontalContainer
            ]}
        >

            {/* Going checkbox */}

            <Pressable
                onPress={handleGoing}
                accessibilityRole="checkbox"
                accessibilityLabel="Going"
                accessibilityState={{
                    checked: invitation.rsvp_status === 2
                }}
                style={{
                    padding: 8,
                    alignItems: "center"
                }}
            >
                <Ionicons
                    name={goingIcon}
                    size={28}
                    color="#275640"
                />

                <Text>Going</Text>

            </Pressable>

            {/* Decline checkbox */}

            <Pressable
                onPress={handleDecline}
                accessibilityRole="checkbox"
                accessibilityLabel="Decline"
                accessibilityState={{
                    checked: invitation.rsvp_status === 3
                }}
                style={{
                    padding: 8,
                    alignItems: "center"
                }}
            >
                <Ionicons
                    name={declineIcon}
                    size={28}
                    color="#B22222"
                />

                <Text>Decline</Text>

            </Pressable>

            {/* Event information */}

            <View
                style={[
                    styles.descriptionField,
                    {
                        flex: 1,
                        alignItems: "center"
                    }
                ]}
            >

                {/* Event name */}

                <Text
                    style={[
                        styles.description,
                        styles.horizontalValue,
                        {
                            textAlign: "center"
                        }
                    ]}
                >
                    {event_name}
                </Text>

                {/* Event start date */}

                <Text style={styles.description}>
                    From: {startDate}
                </Text>

                {/* Event end date */}

                <Text style={styles.description}>
                    To: {endDate}
                </Text>

                {/* Event location */}

                {locationName !== "" && (
                    <Text
                        style={[
                            styles.description,
                            {
                                textAlign: "center"
                            }
                        ]}
                    >
                        {locationName}
                    </Text>
                )}

                {/* Event address */}

                {address && (
                    <Text
                        style={[
                            styles.description,
                            {
                                textAlign: "center"
                            }
                        ]}
                    >
                        {address}
                    </Text>
                )}

            </View>

        </View>
    );
};

export default InvitationItem;