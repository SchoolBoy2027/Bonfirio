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
 */

import { Pressable, Text, View } from "react-native";
import DateUtils from "../../lib/DateUtils";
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
 * Initializes form values using an existing event
 * or default values for a new event.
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
     * Submit event form values.
     *
     * @param values Validated form values.
     */
    const handleSubmit = (values: Record<string, string>) =>
    {
        if (onSubmit)
        {
            onSubmit(values);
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
  
        </View>
    );
};

export default EventForm;