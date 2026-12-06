import React from "react";
import { View, Image } from "react-native";
import appStyles from "@/constants/styles";

const SplashScreen = () => {
    return (
        <View style={appStyles.splashContainer}>
            <Image
                source={require("../../../assets/images/BonFireLogo2.png")}
                style={appStyles.splashImage}
                resizeMode="contain"
            />
        </View>
    );
};


export default SplashScreen;