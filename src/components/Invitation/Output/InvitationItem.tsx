/**
 * File: InvitationItem.tsx
 * Project: BonFirio
 * Location: components/Invitation/Output/
 *
 * Description:
 * Displays an individual invitation in a horizontal
 * layout with RSVP checkboxes on the left and
 * invitation information on the right.
 *
 * Features:
 * - Displays event or invitee information.
 * - Maintains consistent horizontal card layout.
 * - Displays RSVP checkboxes for all invitations.
 * - Enables RSVP changes only for the invited user.
 * - Derives checkbox states from rsvp_status.
 * - Delegates RSVP updates through callbacks.
 *
 * RSVP Status:
 * - 1: Pending
 * - 2: Going
 * - 3: Declined
 */

import React from "react";

import {
    View,
    Text,
    Pressable
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import DateUtils from "../../lib/DateUtils";

import styles from "../../../constants/appStyles";

import type { InvitationRecord } from "@/model/dbSchema";

/**
 * InvitationItemProps
 *
 * Defines the properties required to display
 * an individual invitation.
 */
interface InvitationItemProps
{
    invitation: InvitationRecord;
    event_name: string;
    start_date: Date;
    end_date: Date;
    location_name: string | null;
    address: string | null;
    invitee_name: string;
    canRSVP: boolean;
    showInvitee: boolean;
    onRSVP: (rsvpStatus: number) => void;
}

/**
 * InvitationItem
 *
 * Displays invitation information and RSVP controls
 * using a consistent horizontal layout.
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
    invitee_name,
    canRSVP,
    showInvitee,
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
     * handleGoing()
     *
     * Updates the invitation RSVP status to Going.
     *
     * @returns void
     */
    const handleGoing = (): void =>
    {
        if (canRSVP)
        {
            onRSVP(2);
        }
    };

    /**
     * handleDecline()
     *
     * Updates the invitation RSVP status to Declined.
     *
     * @returns void
     */
    const handleDecline = (): void =>
    {
        if (canRSVP)
        {
            onRSVP(3);
        }
    };
    /*
        console.log(
            "InvitationItem Render:",
            invitee_name,
            invitation.rsvp_status,
            goingIcon,
            declineIcon
        );
*/
    return (
        <View
            style={[
                styles.container,
                styles.horizontalContainer,
                {
                    backgroundColor: "#FFFFFF"
                }
            ]}
        >

            {/* Going checkbox */}

            <Pressable
                onPress={handleGoing}
                disabled={!canRSVP}
                accessibilityRole="checkbox"
                accessibilityLabel="Going"
                accessibilityState={{
                    checked: invitation.rsvp_status === 2,
                    disabled: !canRSVP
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
                disabled={!canRSVP}
                accessibilityRole="checkbox"
                accessibilityLabel="Decline"
                accessibilityState={{
                    checked: invitation.rsvp_status === 3,
                    disabled: !canRSVP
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

            {/* Invitation information */}

            <View
                style={[
                    styles.descriptionField,
                    {
                        flex: 1,
                        alignItems: "flex-start"
                    }
                ]}
            >

                {/* Invitee information */}

                {showInvitee && (
                    <Text
                        style={[
                            styles.description,
                            styles.horizontalValue,
                            {
                                textAlign: "left"
                            }
                        ]}
                    >
                        {invitee_name}
                    </Text>
                )}

                {/* Event information */}

                {!showInvitee && (
                    <>

                        <Text
                            style={[
                                styles.description,
                                styles.horizontalValue,
                                {
                                    textAlign: "left"
                                }
                            ]}
                        >
                            {event_name}
                        </Text>

                        <Text style={styles.description}>
                            From: {startDate}
                        </Text>

                        <Text style={styles.description}>
                            To: {endDate}
                        </Text>

                        {locationName !== "" && (
                            <Text style={styles.description}>
                                {locationName}
                            </Text>
                        )}

                        {address && (
                            <Text style={styles.description}>
                                {address}
                            </Text>
                        )}

                    </>
                )}

            </View>

        </View>
    );
};

export default InvitationItem;