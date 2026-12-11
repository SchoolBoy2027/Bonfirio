/**
 * File: LocationScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays the selected event's location on a map.
 * Retrieves the user's current GPS coordinates and
 * calculates estimated distance and travel times.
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

import LocationsAPI, {
    type LocationWithOrganizer
} from "../API/LocationAPI";

import MapWrapper, {
    type TravelEstimate
} from "../components/lib/MapWrapper";

import DateUtils from "../components/lib/DateUtils";

type LocationScreenProps =
    NativeStackScreenProps<RootStackParamList, "LocationScreen">;

const LocationScreen = ({ route }: LocationScreenProps) =>
{
    const { event_id } = route.params;

    const [location, setLocation] =
        useState<LocationWithOrganizer | null>(null);

    const [estimate, setEstimate] =
        useState<TravelEstimate | null>(null);

    const [arrivalTime, setArrivalTime] =
        useState<string>("");

    const [locationMessage, setLocationMessage] =
        useState<string>("Retrieving location...");

    /**
     * Retrieves the event location and calculates
     * travel estimates using the device GPS.
     */
    useEffect(() =>
    {
        const loadLocation = async () =>
        {
            setLocation(null);
            setEstimate(null);
            setArrivalTime("");
            setLocationMessage("Retrieving location...");

            try
            {
                const locationData =
                    await LocationsAPI.getLocation(event_id);

                setLocation(locationData);

                if (
                    locationData &&
                    locationData.latitude != null &&
                    locationData.longitude != null
                )
                {
                    setLocationMessage(
                        "Retrieving GPS coordinates..."
                    );

                    const origin =
                        await MapWrapper.getCurrentLocation();

                    const destination = {
                        latitude: locationData.latitude,
                        longitude: locationData.longitude
                    };

                    const travelEstimate =
                        MapWrapper.calculateTravelEstimate(
                            origin,
                            destination
                        );

                    setEstimate(travelEstimate);

                    const currentTime =
                        DateUtils.currentTimestamp();

                    const bestArrival =
                        DateUtils.timestampToDate(
                            currentTime +
                            travelEstimate.bestCaseMinutes * 60000
                        );

                    const worstArrival =
                        DateUtils.timestampToDate(
                            currentTime +
                            travelEstimate.worstCaseMinutes * 60000
                        );

                    const timeOptions: Intl.DateTimeFormatOptions = {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true
                    };

                    const bestTime =
                        bestArrival.toLocaleTimeString(
                            "en-US",
                            timeOptions
                        );

                    const worstTime =
                        worstArrival.toLocaleTimeString(
                            "en-US",
                            timeOptions
                        );

                    setArrivalTime(
                        `${bestTime} - ${worstTime}`
                    );

                    setLocationMessage("");
                }
                else
                {
                    setLocationMessage(
                        "Location has not been provided for this event."
                    );
                }
            }
            catch (error)
            {
                console.error("Location error:", error);

                setLocationMessage(
                    "Unable to retrieve location or travel estimates."
                );
            }
        };

        loadLocation();

    }, [event_id]);

    let travelInformation: string = locationMessage;

    if (estimate)
    {
        travelInformation =
            `As the crow flies: ${estimate.distanceMiles.toFixed(1)} miles\n` +
            `Best Case: ${Math.round(estimate.bestCaseMinutes)} minutes\n` +
            `Worst Case: ${Math.round(estimate.worstCaseMinutes)} minutes\n` +
            `Estimated ETA: ${arrivalTime}\n` +
            `Estimates only - actual travel times may vary.`;
    }

    return (
        <View style={appStyles.container}>

            {location &&
                location.latitude != null &&
                location.longitude != null ? (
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
                        {travelInformation}
                    </Text>

                    <View style={appStyles.mapContainer}>
                        <MapView
                            style={appStyles.map}
                            showsUserLocation={true}
                            showsMyLocationButton={true}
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
                                    travelInformation
                                }
                            />
                        </MapView>
                    </View>
                </>
            ) : (
                <Text style={appStyles.emptyText}>
                    {locationMessage}
                </Text>
            )}

        </View>
    );
};

export default LocationScreen;