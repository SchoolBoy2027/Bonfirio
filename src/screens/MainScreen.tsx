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
 */

import {
    Image,
    Pressable,
    Text,
    View
} from "react-native";

import CardDeck from "@/components/lib/CardDeck";
import appStyles from "@/constants/appStyles";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";
import UploadTestData from "@/data/uploadTestData";

type MainScreenProps =
    NativeStackScreenProps<RootStackParamList, "MainScreen">;

// Temporary logged-in user for testing.
const user_id: string = "alison_test0001";

const handleUploadTestData = async () => {
    try {
        await UploadTestData.upload();
        console.log("Test data uploaded successfully.");
    }
    catch (error) {
        console.error("Test data upload failed:", error);
    }
};

const MainScreen = ({ navigation }: MainScreenProps) => {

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
                        event_name: "MyEvents"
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
                        event_name: "MyEvents"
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
                        event_name: "MyEvents"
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
                        event_name: "MyEvents"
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
                        "EventsScreen", {
                        user_id: user_id,                       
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