/**
 * BonFirio model: Item
 * PostgreSQL table: items
 *
 * SQL reference (run in Supabase SQL Editor, 
              not in React Native):
 *
 * CREATE TABLE items (
 *     item_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 *     event_id BIGINT NOT NULL REFERENCES events(event_id),
 *     description VARCHAR(255) NOT NULL,
 *     quantity INTEGER DEFAULT 1,
 *     assigned_to UUID REFERENCES users(user_id),
 *     completed BOOLEAN DEFAULT FALSE,
 *     CHECK (quantity > 0)
 * );
 *
 * Note: Database constraints, 
              authentication, 
              and RLS must be enforced server-side.
 */


export const ItemModel = {
                        item_id: {
                         type: "number", 
                                    label: "Item ID", 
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
                                    label: "Item Description", 
                                    required: true, 
                                    editable: true, 
                                    maxLength: 255 
 },                        
                        quantity: {
                         type: "number", 
                                    label: "Quantity", 
                                    required: false, 
                                    editable: true, 
                                    rule: "positiveInteger", 
                                    defaultValue: 1 
 },                        
                        assigned_to: {
                         type: "text", 
                                    label: "Assigned To", 
                                    required: false, 
                                    editable: true, 
                                    rule: "uuid" 
 },                        
                        completed: {
                         type: "boolean", 
                                    label: "Completed", 
                                    required: false, 
                                    editable: true, 
                                    defaultValue: false 
 },                        
                          };

export type ItemFormValues = Partial<Record<keyof typeof ItemModel, 
              string | number | boolean | null>>;
