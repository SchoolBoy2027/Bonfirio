
/**
 * File: index.tsx
 * Project: BonFirio
 *
 * Description:
 * Application entry point with safe area support
 * and centralized navigation.
 */

import React, { useState, useEffect } from "react";
import {
    SafeAreaProvider,
    SafeAreaView
} from "react-native-safe-area-context";

import SplashScreen from "../components/lib/SplashScreen";

import AppNavigator from "../navigation/AppNavigator";

const Index = () => {
 const [showSplash, setShowSplash] = useState<boolean>(true);
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);
    return (


        <SafeAreaProvider>
            <SafeAreaView
                style={{ flex: 1 }}
                edges={["top", "bottom", "left", "right"]}
            >
                {showSplash && <SplashScreen />}
                {!showSplash && <AppNavigator />}
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

export default Index;
