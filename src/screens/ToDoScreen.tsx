/**
 * File: ToDosScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays todos for the selected event using local test data.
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
import { ToDoRecord } from "@/model/dbSchema";
import { testToDos } from "@/data/testData";
import DateUtils from "@/components/lib/DateUtils";


type ToDosScreenProps =
    NativeStackScreenProps<RootStackParamList, "ToDoScreen">;

// Set to false to use the database once API integration is implemented.
const useTestData: boolean = true;

const ToDosScreen = ({ route }: ToDosScreenProps) => {
    const { event_id, event_name } = route.params;

    const [todos, setToDos] = useState<ToDoRecord[]>(() => {
        const initialToDos: ToDoRecord[] = [];

        if (useTestData) {
            testToDos.forEach((todo) => {
                if (todo.event_id === event_id) {
                    initialToDos.push({ ...todo });
                }
            });
        }

        return initialToDos;
    });

    const handleToDoPress = (todoId: string) => {
        console.log("ToDo Press:", todoId);
        // Open todo details or edit form later.
    };

    const handleToggleComplete = (todoId: string) => {
        setToDos((currentToDos) => {
            const updatedToDos = currentToDos.map((todo) => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        isDone: !todo.isDone
                    };
                }

                return todo;
            });

            return updatedToDos;
        });
    };

    const handleAddToDo = () => {
        console.log("Add ToDo for event:", event_id);
        // Navigate to the todo form later.
    };

    return (
        <View style={appStyles.container}>
            <Text style={appStyles.sectionTitle}>Event #{event_id}</Text>
            <FlatList
                style={appStyles.CardScroll}
                data={todos}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={appStyles.CardList}
                ListEmptyComponent={
                    <Text style={appStyles.emptyText}>
                        No todos assigned to this event.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={appStyles.Card}>
                        <Pressable
                            style={appStyles.CardContent}
                            onPress={() => handleToDoPress(item.id)}
                        >
                            <Text style={appStyles.CardTitle}>
                                {item.description}
                            </Text>
                            <Text style={appStyles.CardDetail}>
                                Lucky Person: {item.user_name}
                            </Text>
                            <Text style={appStyles.CardDetail}>
                                by: {DateUtils.dateToString(item.dueDate)} To
                            </Text>
                            <Text style={appStyles.CardDetail}>
                                Status: {item.isDone ? "Done" : "Still waiting"}
                            </Text>
                        </Pressable>

                        <Pressable
                            style={appStyles.completeButton}
                            onPress={() => handleToggleComplete(item.id)}
                            accessibilityLabel="Toggle todo completion"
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
                onPress={handleAddToDo}
            >
                <Text style={appStyles.addButtonText}>+ Add ToDo</Text>
            </Pressable>
        </View>
    );
};


export default ToDosScreen;
