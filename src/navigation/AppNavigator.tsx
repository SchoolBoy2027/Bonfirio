/**
 * File: AppNavigator.tsx
 * Project: BonFirio
 *
 * Description:
 * Centralized screen navigation, route definitions,
 * and current user session management.
 *
 * Features:
 * - Provides temporary login for application testing.
 * - Maintains the current user identifier.
 * - Supplies the user identifier to application screens.
 * - Provides centralized navigation and custom headers.
 *
 * TODO:
 * Replace temporary login with Firebase Authentication.
 */

import { useState } from "react";

import {
    NavigationContainer
} from "@react-navigation/native";

import {
    createNativeStackNavigator,
    type NativeStackScreenProps
} from "@react-navigation/native-stack";

const BonFireLogo = require("../../assets/images/BonFireLogo2.png");

import AppHeader from "../components/lib/AppHeader";

import LoginScreen from "../screens/LoginScreen";
import CalendarScreen from "../screens/CalendarScreen";
import ChoresScreen from "../screens/ChoresScreen";
import EventsScreen from "../screens/EventsScreen";
import ExpensesScreen from "../screens/ExpensesScreen";
import InvitationsScreen from "../screens/InvitationsScreen";
import LocationScreen from "../screens/LocationScreen";
import MainScreen from "../screens/MainScreen";
import ToDoScreen from "../screens/ToDosScreen";
import UsersScreen from "../screens/UsersScreen";
import NotificationAPI from "../API/NotificationAPI";

export type RootStackParamList = {
    UsersScreen: {
        user_id: string;
    };
    MainScreen: {
        user_id: string;
    };
    CalendarScreen: {
        user_id: string;
    };
    EventsScreen: {
        user_id: string;
        addEvent?: boolean;
        editEventId?: string;
    };
    ExpensesScreen: {
        event_id?: string;
        event_name?: string;
        user_id: string;
        isOrganizer: boolean;
    };
    ChoresScreen: {
        event_id?: string;
        event_name?: string;
        user_id: string;
        isOrganizer: boolean;
    };
    InvitationsScreen: {
        event_id: string;
        event_name: string;
        user_id: string;
        isOrganizer: boolean;
    };
    LocationScreen: {
        event_id: string;
        event_name: string;
        user_id: string;
        isOrganizer: boolean;
    };
    ToDoScreen: {
        event_id?: string;
        event_name?: string;
        user_id: string;
        isOrganizer: boolean;
    };
};

export type CalendarScreenProps =
    NativeStackScreenProps<RootStackParamList, "CalendarScreen">;

export type ExpensesScreenProps =
    NativeStackScreenProps<RootStackParamList, "ExpensesScreen">;

export type InvitationsScreenProps =
    NativeStackScreenProps<RootStackParamList, "InvitationsScreen">;

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * AppNavigator()
 *
 * Manages the current user session and provides
 * centralized application navigation.
 *
 * @returns React navigation component.
 */
const AppNavigator = () =>
{
    const [user_id, setUserId] =
        useState<string | null>(null);

    /**
     * handleLogin()
     *
     * Establishes the current user session.
     *
     * @param user_id - Selected user identifier.
     * @returns void
     */
    const handleLogin = (user_id: string): void =>
    {
        setUserId(user_id);
        void NotificationAPI.sendWelcomeNotification(user_id);
    };

    /**
     * handleLogout()
     *
     * Clears the current user session and returns
     * the application to the login screen.
     *
     * @returns void
     */
    const handleLogout = (): void =>
    {
        setUserId(null);
    };

    /**
     * handleImagePress()
     *
     * Processes selection of the header image.
     *
     * @returns void
     */
    const handleImagePress = (): void =>
    {
        console.log("Header image pressed, logging out");
        setUserId(null);
        // TODO: Provide user profile and logout options.
    };

    let result: React.JSX.Element;

    if (user_id === null)
    {
        result = (
            <LoginScreen
                onLogin={handleLogin}
            />
        );
    }
    else
    {
        result = (
            <NavigationContainer>
                <Stack.Navigator
                    screenOptions={{
                        header: ({ navigation, route, options, back }) =>
                        {
                            let onBackPress: (() => void) | undefined;

                            if (back)
                            {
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
                        name="MainScreen"
                        component={MainScreen}
                        options={{ title: "BonFirio" }}
                        initialParams={{ user_id: user_id }}
                    />

                    <Stack.Screen
                        name="CalendarScreen"
                        component={CalendarScreen}
                        options={{ title: "Bonfirio Events" }}
                        initialParams={{ user_id: user_id }}
                    />

                    <Stack.Screen
                        name="EventsScreen"
                        component={EventsScreen}
                        options={{ title: "Events" }}
                        initialParams={{ user_id: user_id }}
                    />

                    <Stack.Screen
                        name="ExpensesScreen"
                        component={ExpensesScreen}
                        options={{ title: "Expenses" }}
                        initialParams={{
                            user_id: user_id,
                            isOrganizer: false
                        }}
                    />

                    <Stack.Screen
                        name="UsersScreen"
                        component={UsersScreen}
                        options={{ title: "My Friends" }}
                        initialParams={{ user_id: user_id }}
                    />

                    <Stack.Screen
                        name="ChoresScreen"
                        component={ChoresScreen}
                        options={{ title: "Chores" }}
                        initialParams={{
                            user_id: user_id,
                            isOrganizer: false
                        }}
                    />

                    <Stack.Screen
                        name="InvitationsScreen"
                        component={InvitationsScreen}
                        options={{ title: "Invitations" }}
                        initialParams={{
                            user_id: user_id,
                            isOrganizer: false
                        }}
                    />

                    <Stack.Screen
                        name="LocationScreen"
                        component={LocationScreen}
                        options={{ title: "Directions" }}
                        initialParams={{
                            user_id: user_id,
                            isOrganizer: false
                        }}
                    />

                    <Stack.Screen
                        name="ToDoScreen"
                        component={ToDoScreen}
                        options={{ title: "ToDo List" }}
                        initialParams={{
                            user_id: user_id,
                            isOrganizer: false
                        }}
                    />

                </Stack.Navigator>
            </NavigationContainer>
        );
    }

    return result;
};

export default AppNavigator;