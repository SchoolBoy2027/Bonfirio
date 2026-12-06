
/**
 * File: LocationScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays the selected event's location on a map.
 *
 * Database:
 * EventsAPI -> DBWrapper -> Supabase
 */

import { useEffect, useState } from "react";

import {
    StyleSheet,
    Text,
    View
} from "react-native";

import MapView, { Marker } from "react-native-maps";

import appStyles from "@/constants/styles";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import { LocationRecord } from "@/model/dbSchema";
import { testLocations } from "@/data/testData";
import DateUtils from "@/components/lib/DateUtils";



type LocationScreenProps =
    NativeStackScreenProps<RootStackParamList, "LocationScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = true;

const LocationScreen = ({ route }: LocationScreenProps) => {

    const { event_id, event_name } = route.params;

    const [location, setLocation] =
        useState<LocationRecord | null>(null);

    useEffect(() => {
        const loadLocation = async () => {
            let locationData: LocationRecord | null = null;

            if (useTestData) {
                const foundLocation = testLocations.find((event) => {
                    return event.event_id === event_id;
                });

                if (foundLocation) {
                    locationData = foundLocation;
                }
            } else {
                // Database integration will use EventsAPI.
                // locationData =
                //     await EventsAPI.getEventLocation(event_id);
            }

            setLocation(locationData);
        };

        loadLocation();
    }, [event_id]);

    const distance: number = 12.5;
    const travelTime: number = 22;
    const arrivalTime: string = "11:21 PM";


    return (
        <View style={appStyles.container}>

            {location ? (
                <>
                    <Text style={appStyles.eventTitle}>
                        {location.eventStr}
                    </Text>

                    <Text style={appStyles.locationText}>
                        {location.locationName}
                    </Text>

                    <Text style={appStyles.locationText}>
                        {location.locationAddress}
                    </Text>

                <Text style={appStyles.locationText}>
                    {
                        `Distance: ${distance} miles\n` +
                        `Travel Time: ${travelTime} minutes\n` +
                        `ETA: ${arrivalTime}`
                    }
                    </Text>


                    <View style={appStyles.mapContainer}>
                        <MapView
                            style={appStyles.map}
                            initialRegion={{
                                latitude: location.latitude,
                                longitude: location.longitude,
                                latitudeDelta: 0.02,
                                longitudeDelta: 0.02
                            }}
                        >
                            <Marker
                                coordinate={{
                                    latitude: location.latitude,
                                    longitude: location.longitude
                                }}
                                title={location.eventStr}
                                description={
                                    `${location.locationName}\n` +
                                    `Distance: ${distance} miles\n` +
                                    `Travel Time: ${travelTime} minutes\n` +
                                    `ETA: ${arrivalTime}`
                                }
                            />
                        </MapView>
                    </View>
                </>
            ) : (
                <Text style={appStyles.emptyText}>
                    No location found for this event.
                </Text>
            )}

        </View>
    );
};

export default LocationScreen;
