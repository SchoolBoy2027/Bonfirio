
/**
 * File: AppNavigator.tsx
 * Project: BonFirio
 *
 * Description:
 * Centralized screen navigation and route definitions.
 */

import React from "react";

import {
    NavigationContainer
} from "@react-navigation/native";

import {
    View,
    Text,
    Pressable,
    Image
} from "react-native";

import {
    createNativeStackNavigator,
    type NativeStackScreenProps
} from "@react-navigation/native-stack";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

const BonFireLogo = require("../../assets/images/BonFireLogo2.png");

import AppHeader from "../components/lib/AppHeader";

import CalendarScreen from "../screens/CalendarScreen";
import EventsScreen from "../screens/EventsScreen";
import ExpensesScreen from "../screens/ExpensesScreen";
import ChoresScreen from "../screens/ChoresScreen";
import ParticipantsScreen from "../screens/ParticipantsScreen";
import LocationScreen from "../screens/LocationScreen";
import ToDoScreen from "../screens/ToDoScreen";

// All route names and parameters are defined here.
export type RootStackParamList = {
    CalendarScreen: { user_id: string }
    EventsScreen: { user_id: string }
    ExpensesScreen: { event_id: string, event_name: string };
    ChoresScreen: { event_id: string, event_name: string };
    ParticipantsScreen: { event_id: string, event_name: string };
    LocationScreen: { event_id: string, event_name: string };
    ToDoScreen: { event_id: string, event_name: string };
    
};

export type CalendarScreenProps =
    NativeStackScreenProps<RootStackParamList, "CalendarScreen">;

export type ExpensesScreenProps =
    NativeStackScreenProps<RootStackParamList, "ExpensesScreen">;

export type ParticipantsScreenProps =
    NativeStackScreenProps<RootStackParamList, "ParticipantsScreen">;

const Stack = createNativeStackNavigator<RootStackParamList>();

const handleImagePress = () => {
        console.log("Header image pressed");
    };

const AppNavigator = () => {
    return (
        <NavigationContainer>
        <Stack.Navigator
                screenOptions={{
                        header: ({ navigation, route, options, back }) => {

                            let onBackPress: (() => void) | undefined;

                            if (back) {
                                onBackPress = () => navigation.goBack();
                            }

                            return (
                                <AppHeader
                                    title={options.title ?? route.name}
                                    profileImage={BonFireLogo}
                                    onImagePress={handleImagePress}
                                    onBackPress={onBackPress}
                                />
                            );
                        }
                    }}
                >
                <Stack.Screen
                    name="CalendarScreen"
                    component={CalendarScreen}
                    options={{
                        title: "Bonfirio Events"
                    }}
                />

                <Stack.Screen
                    name="EventsScreen"
                    component={EventsScreen}
                    options={{
                        title: "Events"
                    }}
                />

                <Stack.Screen
                    name="ExpensesScreen"
                    component={ExpensesScreen}
                    options={{
                        title: "Expenses"
                    }}
                />

                <Stack.Screen
                    name="ChoresScreen"
                    component={ChoresScreen}
                    options={{ title: "Chores" }}
                />

                <Stack.Screen
                    name="ParticipantsScreen"
                    component={ParticipantsScreen}
                    options={{ title: "Participants" }}
                />
                <Stack.Screen
                    name="LocationScreen"
                    component={LocationScreen}
                    options={{ title: "Directions" }}
                />
                <Stack.Screen
                    name="ToDoScreen"
                    component={ToDoScreen}
                    options={{ title: "ToDo List" }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
