
/**
 * File: Participants.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays participants associated with a selected event.
 *
 * Features:
 * - Receives event_id from the parent screen.
 * - Displays participants in a scrollable card list.
 * - Filters participants by event_id.
 * - Toggles confirmation status.
 * - Supports local test data without database access.
 *
 * Database:
 * ParticipantsAPI -> DBWrapper -> Supabase
 */

import { useEffect, useState } from "react";

import {
    FlatList,
    Pressable,
    Text,
    View
} from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";
import appStyles from "@/constants/styles";
import { ParticipantRecord } from "@/model/dbSchema";
import { testParticipants } from "@/data/testData";
import DateUtils from "@/components/lib/DateUtils";


type ParticipantsScreenProps =
    NativeStackScreenProps<RootStackParamList, "ParticipantsScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = true;

const Participants = ({ route }: ParticipantsScreenProps) => {

    const { event_id, event_name } = route.params;

    const [participants, setParticipants] =
        useState<ParticipantRecord[]>([]);

    useEffect(() => {
        const loadParticipants = async () => {
            let participantData: ParticipantRecord[] = [];

            if (useTestData) {
                participantData = testParticipants.filter((participant) => {
                    return participant.event_id === event_id;
                });
            } else {
                // Database integration will use ParticipantsAPI.
                // participantData =
                //     await ParticipantsAPI.getParticipants(event_id);
            }

            setParticipants(participantData);
        };

        loadParticipants();
    }, [event_id]);

    const handleParticipantPress = (participant: ParticipantRecord) => {
        console.log("Participant Press:", participant.id);
        // Open participant details later.
    };

    const handleToggleConfirmed = (participantId: string) => {
        if (useTestData) {
            setParticipants((currentParticipants) => {
                return currentParticipants.map((participant) => {
                    if (participant.id === participantId) {
                        return {
                            ...participant,
                            isConfirmed: !participant.isConfirmed
                        };
                    }

                    return participant;
                });
            });
        } else {
            // Database integration will update confirmation status.
            // Use ParticipantsAPI later.
        }
    };

    const handleAddParticipant = () => {
        console.log("Add Participant for event:", event_id);
        // Navigate to Add Participant form later.
    };

    let message: string = "";

    if (participants.length > 0) {
        message = `R.S.V.P. for ${participants[0].eventStr}`;
    } else {
        message = "You haven't invited anyone yet!";
    }

    return (
        <View style={appStyles.container}>

            <Text style={appStyles.sectionTitle}>
                  {message}
            </Text>

            <FlatList
                style={appStyles.participantScroll}
                data={participants}
                keyExtractor={(item) => item.id}
                contentContainerStyle={appStyles.participantList}
                ListEmptyComponent={
                    <Text style={appStyles.emptyText}>
                        No participants found for this event.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={appStyles.participantCard}>

                        <Pressable
                            style={appStyles.participantContent}
                            onPress={() => handleParticipantPress(item)}
                        >
                            <Text style={appStyles.participantTitle}>
                                {item.inviteeName}
                            </Text>

                        </Pressable>

                        <View style={appStyles.participantActions}>

                            <Text style={appStyles.statusText}>
                                {item.isConfirmed
                                    ? "Confirmed"
                                    : "Not Confirmed"}
                            </Text>

                            <Pressable
                                style={appStyles.statusButton}
                                onPress={() =>
                                    handleToggleConfirmed(item.id)
                                }
                            >
                                <Text style={appStyles.statusButtonText}>
                                    {item.isConfirmed
                                        ? "Mark Not Confirmed"
                                        : "Mark Confirmed"}
                                </Text>
                            </Pressable>

                        </View>

                    </View>
                )}
            />

            <Pressable
                style={appStyles.addButton}
                onPress={handleAddParticipant}
            >
                <Text style={appStyles.addButtonText}>
                    + Add Participant
                </Text>
            </Pressable>

        </View>
    );
};

export default Participants;
