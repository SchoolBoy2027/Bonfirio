/**
 * File: EventForm.tsx
 * Project: BonFirio
 *
 * Description:
 * Handles adding, updating, and deleting event records.
 *
 * Features:
 * - Initializes form values for new events.
 * - Populates form values for existing events.
 * - Uses EventFormBuilder for rendering and validation.
 * - Handles submission and deletion through parent callbacks.
 * - Uses DateUtils for date formatting.
 * - Uses MapPicker for selecting event coordinates.
 */

import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";

import DateUtils from "../../lib/DateUtils";
import MapWrapper, { type Coordinates } from "../../lib/MapWrapper";
import MapPicker from "../../lib/MapPicker";

import EventFormBuilder from "./EventFormBuilder";
import type { EventRecord } from "@/model/dbSchema";

/**
 * EventFormProps
 *
 * @property organizer_id - Event organizer identifier.
 * @property event - Optional existing event record.
 * @property onSubmit - Callback for submitting form values.
 * @property onDelete - Callback for deleting an event.
 */
interface EventFormProps
{
    organizer_id: string;
    event?: EventRecord;
    onSubmit?: (values: Record<string, string>) => void;
    onDelete?: (eventId: string) => void;
}

/**
 * EventForm
 *
 * Provides a form for creating, updating, and deleting
 * event records.
 *
 * @param props Event form properties.
 * @returns React Native event form component.
 */
const EventForm = ({
    organizer_id,
    event,
    onSubmit,
    onDelete
}: EventFormProps) =>
{
    const [showMap, setShowMap] = useState<boolean>(false);

    const [coordinates, setCoordinates] =
        useState<Coordinates | null>(() =>
        {
            let result: Coordinates | null = null;

            if (
                event &&
                event.latitude != null &&
                event.longitude != null
            )
            {
                result = {
                    latitude: event.latitude,
                    longitude: event.longitude
                };
            }

            return result;
        });

    const [mapCoordinates, setMapCoordinates] =
        useState<Coordinates | null>(null);

    const initialValues: Record<string, string> =
    {
        organizer_id: organizer_id,
        title: "",
        description: "",
        start_date: DateUtils.currentDate(),
        end_date: DateUtils.currentDate(),
        location_name: "",
        address: "",
        latitude: "",
        longitude: "",
        event_type: "None",
        created_at: DateUtils.currentDate()
    };

    let submitButtonText = "Add Event";

    if (event)
    {
        initialValues.event_id = event.event_id;
        initialValues.organizer_id = event.organizer_id;
        initialValues.title = event.title;
        initialValues.description = event.description ?? "";

        initialValues.start_date =
            DateUtils.dateToString(event.start_date);

        initialValues.end_date =
            DateUtils.dateToString(event.end_date);

        initialValues.location_name = event.location_name ?? "";
        initialValues.address = event.address ?? "";
        initialValues.latitude = String(event.latitude ?? "");
        initialValues.longitude = String(event.longitude ?? "");
        initialValues.event_type = event.event_type;

        initialValues.created_at =
            DateUtils.dateToString(event.created_at);

        submitButtonText = "Update Event";
    }

    /**
     * Opens the map using existing event coordinates
     * or the user's current GPS location.
     */
    const handleOpenMap = async (): Promise<void> =>
    {
        try
        {
            let initialCoordinates = coordinates;

            if (!initialCoordinates)
            {
                initialCoordinates =
                    await MapWrapper.getCurrentLocation();
            }

            setMapCoordinates(initialCoordinates);
            setShowMap(true);
        }
        catch (error)
        {
            console.error("Map location error:", error);

            Alert.alert(
                "Location Error",
                "Unable to retrieve your current location."
            );
        }
    };

    /**
     * Stores the confirmed coordinates.
     *
     * @param selectedCoordinates Selected map coordinates.
     */
    const handleLocationSelect = (
        selectedCoordinates: Coordinates
    ): void =>
    {
        setCoordinates(selectedCoordinates);
        setShowMap(false);
    };

    /**
     * Closes the map without changing selected coordinates.
     */
    const handleMapCancel = (): void =>
    {
        setShowMap(false);
    };

    /**
     * Submit event form values, including selected coordinates.
     *
     * @param values Validated form values.
     */
    const handleSubmit = (values: Record<string, string>) =>
    {
        if (onSubmit)
        {
            const eventValues = { ...values };

            if (coordinates)
            {
                eventValues.latitude =
                    String(coordinates.latitude);

                eventValues.longitude =
                    String(coordinates.longitude);
            }

            onSubmit(eventValues);
        }
    };

    /**
     * Delete the existing event record.
     */
    const handleDelete = () =>
    {
        if (event && onDelete)
        {
            onDelete(event.event_id);
        }
    };

    return (
        <View>

            <Pressable
                onPress={handleOpenMap}
                style={{
                    backgroundColor: "#275640",
                    padding: 12,
                    margin: 10,
                    borderRadius: 5,
                    alignItems: "center"
                }}
            >
                <Text style={{ color: "white", fontSize: 16 }}>
                    Select Location
                </Text>
            </Pressable>

            {coordinates && (
                <Text
                    style={{
                        color: "#275640",
                        textAlign: "center",
                        marginBottom: 10
                    }}
                >
                    Latitude: {coordinates.latitude.toFixed(6)}
                    {"\n"}
                    Longitude: {coordinates.longitude.toFixed(6)}
                </Text>
            )}

            <EventFormBuilder
                initialValues={initialValues}
                submitButtonText={submitButtonText}
                onSubmit={handleSubmit}
            />

            {event && (
                <Pressable
                    onPress={handleDelete}
                    style={{
                        backgroundColor: "#B22222",
                        padding: 12,
                        margin: 10,
                        borderRadius: 5,
                        alignItems: "center"
                    }}
                >
                    <Text style={{ color: "white", fontSize: 16 }}>
                        Delete Event
                    </Text>
                </Pressable>
            )}

            {showMap && mapCoordinates && (
                <MapPicker
                    initialCoordinates={mapCoordinates}
                    onSelect={handleLocationSelect}
                    onCancel={handleMapCancel}
                />
            )}

        </View>
    );
};

export default EventForm;