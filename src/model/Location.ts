/**
 * BonFirio model: Location
 * PostgreSQL table: locations
 *
 * SQL reference (run in Supabase SQL Editor, 
              not in React Native):
 *
 * CREATE TABLE locations (
 *     location_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 *     event_id BIGINT NOT NULL REFERENCES events(event_id),
 *     description VARCHAR(255) NOT NULL,
 *     assigned_to UUID REFERENCES users(user_id),
 *     due_date TIMESTAMPTZ,
 *     completed BOOLEAN DEFAULT FALSE
 * );
 *
 * Note: Database constraints, 
              authentication, 
              and RLS must be enforced server-side.
 */

export const LocationModel = {
                      location_id: {
                                type: "number",
                                label: "Location ID",
                                required: false,
                                editable: false,
                                rule: "integer"
                      },
                      event_id: {
                                type: "number",
                                label: "Event ID",
                                required: true,
                                editable: false,
                                rule: "integer"
                      },

                      description: {
                                type: "text",
                                label: "Location Description",
                                required: true,
                                editable: true,
                                maxLength: 255
                      },
                      assigned_to: {
                                type: "text",
                                label: "Assigned To",
                                required: false,
                                editable: true,
                                rule: "uuid"
                      },
                      due_date: {
                                type: "datetime",
                                label: "Do Date",
                                required: false,
                                editable: true
                      },
                      completed: {
                                type: "boolean",
                                label: "Completed",
                                required: false,
                                editable: true,
                                defaultValue: false
                      },
};

export type LocationFormValues = Partial<Record<keyof typeof LocationModel,
  string | number | boolean | null>>;
