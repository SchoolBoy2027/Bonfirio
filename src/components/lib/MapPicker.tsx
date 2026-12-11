/**
 * File: MapPicker.tsx
 *
 * Description:
 * Reusable interactive map component for selecting
 * geographic coordinates.
 *
 * Features:
 * - Display an interactive map.
 * - Accept existing coordinates.
 * - Select coordinates by tapping the map.
 * - Display a marker at the selected location.
 * - Return confirmed coordinates to the calling component.
 * - Cancel without changing existing coordinates.
 */

import { useState } from "react";

import {
    Modal,
    View,
    Text,
    Pressable,
    StyleSheet
} from "react-native";

import MapView, { Marker } from "react-native-maps";

import type { Coordinates } from "./MapWrapper";

interface MapPickerProps
{
    initialCoordinates: Coordinates;
    onSelect: (coordinates: Coordinates) => void;
    onCancel: () => void;
}

const MapPicker = ({
    initialCoordinates,
    onSelect,
    onCancel
}: MapPickerProps) =>
{
    const [coordinates, setCoordinates] =
        useState<Coordinates>(initialCoordinates);

    /**
     * Returns the selected coordinates to the caller.
     */
    const handleSelect = (): void =>
    {
        onSelect(coordinates);
    };

    return (
        <Modal
            visible={true}
            animationType="slide"
            onRequestClose={onCancel}
        >
            <View style={styles.container}>

                <Text style={styles.title}>
                    Tap the map to select a location
                </Text>

                <MapView
                    style={styles.map}
                    initialRegion={{
                        latitude: initialCoordinates.latitude,
                        longitude: initialCoordinates.longitude,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05
                    }}
                    onPress={(event) =>
                    {
                        setCoordinates(
                            event.nativeEvent.coordinate
                        );
                    }}
                >
                    <Marker coordinate={coordinates} />
                </MapView>

                <Text style={styles.coordinates}>
                    Latitude: {coordinates.latitude.toFixed(6)}
                    {"\n"}
                    Longitude: {coordinates.longitude.toFixed(6)}
                </Text>

                <Pressable
                    style={styles.button}
                    onPress={handleSelect}
                >
                    <Text style={styles.buttonText}>
                        Confirm Location
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.button}
                    onPress={onCancel}
                >
                    <Text style={styles.buttonText}>
                        Cancel
                    </Text>
                </Pressable>

            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        paddingTop: 50,
        backgroundColor: "#FFFDD0"
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#275640",
        textAlign: "center",
        marginBottom: 10
    },
    map: {
        flex: 1,
        width: "100%"
    },
    coordinates: {
        fontSize: 16,
        color: "#000000",
        padding: 10,
        textAlign: "center"
    },
    button: {
        backgroundColor: "#275640",
        padding: 12,
        marginVertical: 5,
        borderRadius: 5,
        alignItems: "center"
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16
    }
});

export default MapPicker;