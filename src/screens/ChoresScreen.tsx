/**
 * File: ChoresScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays chores for the selected event using local test data.
 * Database integration will be added later.
 */

import React, { useState } from "react";

import {
    View,
    Text,
    Pressable,
    FlatList,
    ScrollView
} from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";
import appStyles from "@/constants/styles";
import { EventChoreRecord } from "@/model/dbSchema";
import { testChores } from "@/data/testData";
import DateUtils from "@/components/lib/DateUtils";


type ChoresScreenProps =
    NativeStackScreenProps<RootStackParamList, "ChoresScreen">;

// Set to false to use the database once API integration is implemented.
const useTestData: boolean = true;

const ChoresScreen = ({ route }: ChoresScreenProps) => {
    const { event_id, event_name } = route.params;

    const [chores, setChores] = useState<EventChoreRecord[]>(() => {
        const initialChores: EventChoreRecord[] = [];

        if (useTestData) {
            testChores.forEach((chore) => {
                if (chore.event_id === event_id) {
                    initialChores.push({ ...chore });
                }
            });
        }

        return initialChores;
    });

    const handleChorePress = (choreId: string) => {
        console.log("Chore Press:", choreId);
        // Open chore details or edit form later.
    };

    const handleToggleComplete = (choreId: string) => {
        setChores((currentChores) => {
            const updatedChores = currentChores.map((chore) => {
                if (chore.id === choreId) {
                    return {
                        ...chore,
                        isDone: !chore.isDone
                    };
                }

                return chore;
            });

            return updatedChores;
        });
    };

    const handleAddChore = () => {
        console.log("Add Chore for event:", event_id);
        // Navigate to the chore form later.
    };

    return (
        <View style={appStyles.container}>
            <Text style={appStyles.sectionTitle}>Event #{event_id}</Text>
            <FlatList
                style={appStyles.choreScroll}
                data={chores}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={appStyles.choreList}
                ListEmptyComponent={
                    <Text style={appStyles.emptyText}>
                        No chores assigned to this event.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={appStyles.choreCard}>
                        <Pressable
                            style={appStyles.choreContent}
                            onPress={() => handleChorePress(item.id)}
                        >
                            <Text style={appStyles.choreTitle}>
                                {item.description}
                            </Text>
                            <Text style={appStyles.choreDetail}>
                                Lucky Person: {item.assignedToUserName}
                            </Text>
                            <Text style={appStyles.choreDetail}>
                                When: {DateUtils.dateToString(item.startDateTime)} To
                            </Text>
                            <Text style={appStyles.choreDetail}>
                                Status: {item.isDone ? "Done" : "Still waiting"}
                            </Text>
                        </Pressable>

                        <Pressable
                            style={appStyles.completeButton}
                            onPress={() => handleToggleComplete(item.id)}
                            accessibilityLabel="Toggle chore completion"
                        >
                            
                            <Text style={appStyles.completeButtonText}>
                                {item.isDone ? "Mark Not Done" : "Mark Done"}
                            </Text>
                        </Pressable>
                    
                    </View>
                  
                )}
            />

            <Pressable
                style={appStyles.addButton}
                onPress={handleAddChore}
            >
                <Text style={appStyles.addButtonText}>+ Add Chore</Text>
            </Pressable>
        </View>
    );
};


export default ChoresScreen;
