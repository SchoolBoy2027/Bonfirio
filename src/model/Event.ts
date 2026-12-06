/**
 * BonFirio model: Event
 * PostgreSQL table: events
 *
 * SQL reference (run in Supabase SQL Editor, 
              not in React Native):
 *
 * CREATE TABLE events (
 *     event_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 *     organizer_id UUID NOT NULL REFERENCES users(user_id),
 *     title VARCHAR(200) NOT NULL,
 *     description TEXT,
 *     start_date TIMESTAMPTZ NOT NULL,
 *     end_date TIMESTAMPTZ NOT NULL,
 *     location_name VARCHAR(200),
 *     address TEXT,
 *     latitude DOUBLE PRECISION,
 *     longitude DOUBLE PRECISION,
 *     created_at TIMESTAMPTZ DEFAULT NOW(),
 *     CHECK (end_date >= start_date)
 * );
 *
 * Note: Database constraints, 
              authentication, 
              and RLS must be enforced server-side.
 */

export const EventModel = {
  event_id: {
              type: "text", 
              label: "Event ID", 
              required: false, 
              editable: false, 
              rule: "uuid" 
 },                        
  organizer_id: {
              type: "select", 
              label: "Organizer", 
              required: true, 
              editable: false, 
              rule: "uuid" 
 },                        
  title: {
              type: "text", 
              label: "Event Title", 
              required: true, 
              editable: true, 
              maxLength: 200 
 },                        
  description: {
              type: "textarea", 
              label: "Description", 
              required: false, 
              editable: true 
 },                        
  start_date: {
                         type: "datetime", 
              label: "Start Date", 
              required: true, 
              editable: true 
 },                        
  end_date: {
                         type: "datetime", 
              label: "End Date", 
              required: true, 
              editable: true 
 },                        
  location_name: {
                         type: "text", 
              label: "Location", 
              required: false, 
              editable: true, 
              maxLength: 200 
 },                        
  address: {
                type: "textarea", 
              label: "Address", 
              required: false, 
              editable: true 
 },                        
  latitude: {
                         type: "number", 
              label: "Latitude", 
              required: false, 
              editable: false, 
              rule: "latitude" 
 },                        
  longitude: {
                         type: "number", 
              label: "Longitude", 
              required: false, 
              editable: false, 
              rule: "longitude" 
 },                        
  created_at: {
                         type: "datetime", 
              label: "Created At", 
              required: false, 
              editable: false 
 },                        
};

export type EventFormValues = Partial<Record<keyof typeof EventModel, 
              string | number | boolean | null>>;
