/**
 * File: LoginScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Provides a temporary login screen for testing the
 * application using registered Firebase users.
 *
 * Features:
 * - Retrieves registered users through UsersAPI.
 * - Displays users through a selection control.
 * - Returns the selected user_id to AppNavigator.
 * - Supports testing without Firebase Authentication.
 *
 * TODO:
 * Replace temporary user selection with authenticated login.
 */

import React from "react";
import { View, Text, Image } from "react-native";

import FormBuilder, {
    type FormInput
} from "@/components/lib/FormBuilder";

import UsersAPI from "@/API/UsersAPI";
import appStyles from "../constants/appStyles";

interface LoginScreenProps
{
    onLogin: (user_id: string) => void;
}

const LoginScreen = ({
    onLogin
}: LoginScreenProps) =>
{
    const inputs: FormInput[] = [
        {
            name: "user_id",
            label: "Select User",
            type: "select",
            required: true,
            query: UsersAPI.getUserOptions
        }
    ];

    /**
     * handleLogin()
     *
     * Returns the selected user identifier to the
     * application navigator.
     *
     * @param values - Submitted form values.
     * @returns void
     */
    const handleLogin = (
        values: Record<string, string>
    ): void =>
    {
        onLogin(values.user_id);
    };

    return (
        <View style={appStyles.container}>

            <View style={appStyles.splashContainer}>
            <Image
                source={require("../../assets/images/BonFireLogo2.png")}
                style={appStyles.splashImage}
                resizeMode="contain"
            />
            </View>
  
            <FormBuilder
                inputs={inputs}
                initialValues={{ user_id: "" }}
                submitButtonText="Login"
                onSubmit={handleLogin}
            />

        </View>
    );
};

export default LoginScreen;