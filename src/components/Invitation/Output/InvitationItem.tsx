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

import appStyles from "../../../constants/appStyles";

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
            style={appStyles.eventCard}
        >

            {/* Going checkbox */}
            <View style={appStyles.buttonRow}>
            <Pressable
                onPress={handleGoing}
                disabled={!canRSVP}
                accessibilityRole="checkbox"
                accessibilityLabel="Going"
                accessibilityState={{
                    checked: invitation.rsvp_status === 2,
                    disabled: !canRSVP
                }}
                style={appStyles.checkBox}
            >
                <Ionicons
                    name={goingIcon}
                    size={appStyles.icon.height}
                    color={appStyles.icon.color}
                />

                <Text>Going</Text>

            </Pressable>

            {!showInvitee && (
                    <>
                        <Text style={appStyles.CardTitle}>
                            {event_name}
                        </Text>
                    </>
                    )
            }

            <Pressable
                onPress={handleDecline}
                disabled={!canRSVP}
                accessibilityRole="checkbox"
                accessibilityLabel="Decline"
                accessibilityState={{
                    checked: invitation.rsvp_status === 3,
                    disabled: !canRSVP
                }}
                style={appStyles.checkBox}
            >
                <Ionicons
                    name={declineIcon}
                    size={appStyles.deleteIcon.height}
                    color={appStyles.deleteIcon.color}
                />

                <Text>Decline</Text>

            </Pressable>
            </View>
            {/* Invitation information */}

            <View style={appStyles.CardContent } >

                {showInvitee && (
                    <Text style={appStyles.CardTitle }>
                        {invitee_name}
                    </Text>
                )}

                {!showInvitee && (
                    <>

                        <Text style={appStyles.CardDetail}>
                             {startDate} to {endDate}
                        </Text>

                        {locationName !== "" && (
                            <Text style={appStyles.CardDetail }>
                                {locationName}
                            </Text>
                        )}

                        {address && (
                            <Text style={appStyles.CardDetail }>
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