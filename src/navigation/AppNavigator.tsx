
/**
 * File: AppNavigator.tsx
 * Project: BonFirio
 *
 * Description:
 * Centralized screen navigation and route definitions.
 */


import {
    NavigationContainer
} from "@react-navigation/native";


import {
    createNativeStackNavigator,
    type NativeStackScreenProps
} from "@react-navigation/native-stack";



const BonFireLogo = require("../../assets/images/BonFireLogo2.png");

import AppHeader from "../components/lib/AppHeader";

import CalendarScreen from "../screens/CalendarScreen";
import ChoresScreen from "../screens/ChoresScreen";
import EventsScreen from "../screens/EventsScreen";
import ExpensesScreen from "../screens/ExpensesScreen";
import InvitationsScreen from "../screens/InvitationsScreen";
import LocationScreen from "../screens/LocationScreen";
import MainScreen from "../screens/MainScreen";
import ToDoScreen from "../screens/ToDosScreen";
import UsersScreen from "../screens/UsersScreen";

export type RootStackParamList = {
    UsersScreen: { user_id?: string; };
    MainScreen: { user_id?: string; };
    CalendarScreen: { user_id: string; };
    EventsScreen: { user_id: string; };
    ExpensesScreen: { event_id?: string; event_name?: string; user_id?: string; isOrganizer: boolean };
    ChoresScreen: { event_id?: string; event_name?: string; user_id?: string; isOrganizer: boolean };
    InvitationsScreen: { event_id: string; event_name: string; user_id?: string; isOrganizer: boolean };
    LocationScreen: { event_id: string; event_name: string; user_id?: string; isOrganizer: boolean };
    ToDoScreen: { event_id?: string; event_name?: string; user_id?: string; isOrganizer: boolean };
};

export type CalendarScreenProps =
    NativeStackScreenProps<RootStackParamList, "CalendarScreen">;

export type ExpensesScreenProps =
    NativeStackScreenProps<RootStackParamList, "ExpensesScreen">;

export type InvitationsScreenProps =
    NativeStackScreenProps<RootStackParamList, "InvitationsScreen">;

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
                    name="MainScreen"
                    component={MainScreen}
                    options={{ title: "BonFirio" }}
                    initialParams={{ user_id: "john_test0001" }}
                />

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
                    initialParams={{ isOrganizer: false }}
                />

                <Stack.Screen
                    name="UsersScreen"
                    component={UsersScreen}
                    options={{
                        title: "My Friends"
                    }}
                />

                <Stack.Screen
                    name="ChoresScreen"
                    component={ChoresScreen}
                    options={{ title: "Chores" }}
                    initialParams={{ isOrganizer: false }}
                />

                <Stack.Screen
                    name="InvitationsScreen"
                    component={InvitationsScreen}
                    options={{ title: "Invitations" }}
                    initialParams={{ isOrganizer: false }}
                />
                <Stack.Screen
                    name="LocationScreen"
                    component={LocationScreen}
                    options={{ title: "Directions" }}
                    initialParams={{ isOrganizer: false }}
                />
                <Stack.Screen
                    name="ToDoScreen"
                    component={ToDoScreen}
                    options={{ title: "ToDo List" }}
                    initialParams={{ isOrganizer: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
