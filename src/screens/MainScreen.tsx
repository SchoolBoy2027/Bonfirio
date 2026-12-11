/**
 * File: MainScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Provides the main navigation dashboard for the
 * currently logged-in user.
 *
 * Features:
 * - Calendar
 * - My Invitations
 * - My Expenses
 * - My Chores
 * - My ToDo
 *
 * Uses CardDeck in grid mode.
 *
 * Receives the current user_id from AppNavigator
 * and passes it to subsequent screens.
 */

import {
    Image,
    Pressable,
    Text,
    View,   
    ScrollView
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import CardDeck from "@/components/lib/CardDeck";
import appStyles from "@/constants/appStyles";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";
import UploadTestData from "@/data/uploadTestData";

type MainScreenProps =
    NativeStackScreenProps<RootStackParamList, "MainScreen">;

/**
 * handleUploadTestData()
 *
 * Uploads application test data to the database.
 *
 * @returns Promise<void>
 */
const handleUploadTestData = async (): Promise<void> =>
{
    try
    {
        await UploadTestData.upload();
        console.log("Test data uploaded successfully.");
    }
    catch (error)
    {
        console.error("Test data upload failed:", error);
    }
};

/**
 * MainScreen()
 *
 * Displays the main navigation dashboard for the
 * currently logged-in user.
 *
 * @param navigation - Application navigation object.
 * @param route - Route containing the current user_id.
 * @returns React Native dashboard component.
 */
const MainScreen = ({ navigation, route }: MainScreenProps) =>
{
    const { user_id } = route.params;

    const cards = [
        {
            id: "1",
            item: (
                <Pressable
                    style={appStyles.CardContent}
                    onPress={() => navigation.navigate(
                        "CalendarScreen", { user_id }
                    )}
                >
                    <Image
                        source={require("@/assets/images/Calendar.png")}
                        style={{ width: 180, height: 180 }}
                        resizeMode="contain"
                    />
                    <Text style={appStyles.CardTitle}>
                        Calendar
                    </Text>
                </Pressable>
            )
        },
        {
            id: "2",
            item: (
                <Pressable
                    style={appStyles.CardContent}
                    onPress={() => navigation.navigate(
                        "InvitationsScreen", {
                            user_id: user_id,
                            isOrganizer: true,
                            event_id: "None",
                            event_name: "My Invitations"
                        }
                    )}
                >
                    <Image
                        source={require("@/assets/images/Invites.png")}
                        style={{ width: 180, height: 180 }}
                        resizeMode="contain"
                    />
                    <Text style={appStyles.CardTitle}>
                        My Invitations
                    </Text>
                </Pressable>
            )
        },
        {
            id: "3",
            item: (
                <Pressable
                    style={appStyles.CardContent}
                    onPress={() => navigation.navigate(
                        "ExpensesScreen", {
                            user_id: user_id,
                            isOrganizer: true,
                            event_id: "None",
                            event_name: "My Expenses"
                        }
                    )}
                >
                    <Image
                        source={require("@/assets/images/Expenses.png")}
                        style={{ width: 180, height: 180 }}
                        resizeMode="contain"
                    />
                    <Text style={appStyles.CardTitle}>
                        My Expenses
                    </Text>
                </Pressable>
            )
        },
        {
            id: "4",
            item: (
                <Pressable
                    style={appStyles.CardContent}
                    onPress={() => navigation.navigate(
                        "ChoresScreen", {
                            user_id: user_id,
                            isOrganizer: true,
                            event_id: "None",
                            event_name: "My Chores"
                        }
                    )}
                >
                    <Image
                        source={require("@/assets/images/Chores.png")}
                        style={{ width: 180, height: 180 }}
                        resizeMode="contain"
                    />
                    <Text style={appStyles.CardTitle}>
                        My Chores
                    </Text>
                </Pressable>
            )
        },
        {
            id: "5",
            item: (
                <Pressable
                    style={appStyles.CardContent}
                    onPress={() => navigation.navigate(
                        "ToDoScreen", {
                            user_id: user_id,
                            isOrganizer: true,
                            event_id: "None",
                            event_name: "My ToDo List"
                        }
                    )}
                >
                    <Image
                        source={require("@/assets/images/Todo.png")}
                        style={{ width: 180, height: 180 }}
                        resizeMode="contain"
                    />
                    <Text style={appStyles.CardTitle}>
                        My ToDo
                    </Text>
                </Pressable>
            )
        },
        {
            id: "6",
            item: (
                <Pressable
                    style={appStyles.CardContent}
                    onPress={() => navigation.navigate(
                        "UsersScreen", {
                            user_id: user_id
                        }
                    )}
                >
                    <Image
                        source={require("@/assets/images/BonFireLogo2.png")}
                        style={{ width: 180, height: 180 }}
                        resizeMode="contain"
                    />
                    <Text style={appStyles.CardTitle}>
                        Admin
                    </Text>
                </Pressable>
            )
        }
    ];

    return (
        <View style={appStyles.container}>
            <CardDeck
                cards={cards}
                listStyle={false}
            />
        </View>
    );
};

export default MainScreen;