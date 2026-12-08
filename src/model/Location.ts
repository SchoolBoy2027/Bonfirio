/**
 * File: Location.ts
 * Project: BonFirio
 *
 * Description:
 * Defines the field configuration for managing event locations.
 *
 * Location information is stored within the Firebase Firestore
 * events collection.
 *
 * The event_id and organizer_id identify the associated event.
 * These fields are hidden but retained for form submission.
 *
 * Latitude and longitude are populated through map selection
 * and are not directly editable by the user.
 */

export const LocationModel =
{
    event_id:
    {
        type: "text",
        label: "Event ID",
        required: true,
        editable: false,
        hidden: true
    },
    organizer_id:
    {
        type: "text",
        label: "Organizer ID",
        required: true,
        editable: false,
        hidden: true
    },
    location_name:
    {
        type: "text",
        label: "Location Name",
        required: false,
        editable: true,
        maxLength: 200
    },
    address:
    {
        type: "multiline",
        label: "Address",
        required: false,
        editable: true
    },
    latitude:
    {
        type: "number",
        label: "Latitude",
        required: false,
        editable: false,
        hidden: true,
        rule: "latitude"
    },
    longitude:
    {
        type: "number",
        label: "Longitude",
        required: false,
        editable: false,
        hidden: true,
        rule: "longitude"
    }
};

export type LocationFormValues = Partial<
    Record<keyof typeof LocationModel,
        string | number | boolean | null>
>;