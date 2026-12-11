/**
 * File: AppHeader.tsx
 *
 * Description:
 * Reusable compact application header with a centered title,
 * optional back button, and pressable image.
 */

import React from "react";

import {
    View,
    Text,
    Pressable,
    Image,
    type ImageSourcePropType
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import appStyles from "@/constants/appStyles";

export interface AppHeaderProps {
    title: string;
    profileImage: ImageSourcePropType;
    onImagePress: () => void;
    onBackPress?: () => void;
}

const AppHeader = ({
    title,
    profileImage,
    onImagePress,
    onBackPress
}: AppHeaderProps) => {

    return (
            <View
                style={{
                    height: 60,
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 10,
                    backgroundColor: "#275640"
                }}
            >
                <Pressable
                    onPress={onImagePress}
                    style={{
                    width: 50,
                    height: 50,
                    justifyContent: "center",
                    alignItems: "center"
                }}
                >
                    <Image
                        source={profileImage}
                        style={{
                            width: 50,
                            height: 50,
                            borderRadius: 17.5
                        }}
                    />
                </Pressable>

                <Text
                    style={{
                        flex: 1,
                        color: "#FFFFFF",
                        fontSize: 18,
                        fontWeight: "bold",
                        textAlign: "center"
                    }}
                >
                    {title}
                </Text>
                <View style={{ width: 35 }}>
                    {onBackPress && (
                        <Pressable
                            onPress={onBackPress}
                            accessibilityLabel="Back"
                        >
                            <Ionicons
                                name="arrow-back"
                                size={24}
                                color="#FFFFFF"
                            />
                        </Pressable>
                    )}
                </View>

            </View>
    );
};

export default AppHeader;