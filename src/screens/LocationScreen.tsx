/**
 * File: LocationScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays the selected event's location on a map.
 *
 * Database:
 * LocationsAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";

import {
    Text,
    View
} from "react-native";

import MapView, { Marker } from "react-native-maps";

import appStyles from "@/constants/appStyles";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import { testEvents } from "@/data/testData";
import { EventRecord } from "@/model/dbSchema";



type LocationScreenProps =
    NativeStackScreenProps<RootStackParamList, "LocationScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = false;

const LocationScreen = ({ route }: LocationScreenProps) => {

    const { event_id, event_name } = route.params;

    const [location, setLocation] =
        useState<EventRecord | null>(null);

    useEffect(() => {
        const loadLocation = async () => {
            let locationData: EventRecord | null = null;

            if (useTestData) {
                const foundLocation = testEvents.find((event) => {
                    return event.event_id === event_id;
                });

                if (foundLocation) {
                    locationData = foundLocation;
                }
            } else {
                // Database integration will use LocationsAPI.
                // locationData =
                //     await LocationsAPI.getLocation(event_id);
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

            {location &&
                location.latitude !== null &&
                location.longitude !== null ? (
                <>
                    <Text style={appStyles.eventTitle}>
                        {location.title}
                    </Text>

                    <Text style={appStyles.locationText}>
                        {location.location_name}
                    </Text>

                    <Text style={appStyles.locationText}>
                        {location.address}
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
                                title={location.title}
                                description={
                                    `${location.location_name}\n` +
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
                    Location has not been provided for this event.
                </Text>
            )}

        </View>
    );
};

export default LocationScreen;