/**
 * File: Event.ts
 * Project: BonFirio
 *
 * Description:
 * Defines the model and form metadata for events.
 *
 * Events are owned by an organizer and serve as the
 * parent record for participants, expenses, chores,
 * and ToDo items.
 *
 * Location information is maintained within the
 * event record.
 *
 * Database Collection:
 *   events
 *
 * Record Identification:
 *   event_id     - Unique event identifier.
 *   organizer_id - Event owner identifier.
 *
 * Validation Requirements:
 *   End date must be greater than or equal to start date.
 *   Latitude must be between -90 and 90.
 *   Longitude must be between -180 and 180.
 *
 * Database relationships and access permissions must
 * be enforced through application validation and
 * database security rules.
 */
import EventTypesAPI from "@/API/EventTypesAPI";

export const EventModel =
{
  event_id:
  {
    type: "text",
    label: "Event ID",
    required: false,
    editable: false,
    hidden: true
  },

  organizer_id:
  {
    type: "select",
    label: "Organizer",
    required: true,
    editable: false,
    hidden: true
  },
  event_type:
  {
    type: "select",
    label: "Event Type",
    required: false,
    editable: true,
    defaultValue: null,
    query: EventTypesAPI.getEventTypeOptions
  },
  title:
  {
    type: "text",
    label: "Event Title",
    required: true,
    editable: true,
    maxLength: 200
  },

  description:
  {
    type: "textarea",
    label: "Description",
    required: false,
    editable: true
  },

  start_date:
  {
    type: "datetime",
    label: "Start Date",
    required: true,
    editable: true
  },

  end_date:
  {
    type: "datetime",
    label: "End Date",
    required: true,
    editable: true
  },

  location_name:
  {
    type: "text",
    label: "Location",
    required: false,
    editable: true,
    maxLength: 200
  },

  address:
  {
    type: "textarea",
    label: "Address",
    required: false,
    editable: true,

  },

  latitude:
  {
    type: "number",
    label: "Latitude",
    required: false,
    editable: false,
    rule: "latitude",
    hidden: true
  },

  longitude:
  {
    type: "number",
    label: "Longitude",
    required: false,
    editable: false,
    rule: "longitude",
    hidden: true
  },

  created_at:
  {
    type: "datetime",
    label: "Created At",
    required: false,
    editable: false,
    hidden: true
  }
};

export type EventFormValues = Partial<
  Record<
    keyof typeof EventModel,
    string | number | boolean | Date | null
  >
>;