/**
 * BonFirio model: Invitation
 * PostgreSQL table: invitations
 *
 * SQL reference (run in Supabase SQL Editor, 
              not in React Native):
 *
 * CREATE TABLE invitations (
 *     invitation_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 *     event_id BIGINT NOT NULL REFERENCES events(event_id),
 *     invited_by UUID NOT NULL REFERENCES users(user_id),
 *     invitee_email VARCHAR(255) NOT NULL,
 *     invitee_id UUID REFERENCES users(user_id),
 *     status VARCHAR(20) DEFAULT 'Pending',
 *     sent_date TIMESTAMPTZ DEFAULT NOW(),
 *     CHECK (status IN ('Pending', 
              'Accepted', 
              'Declined'))
 * );
 *
 * Note: Database constraints, 
              authentication, 
              and RLS must be enforced server-side.
 */

export const InvitationModel = {
                                invitation_id: {
                         type: "number", 
                                            label: "Invitation ID", 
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
                                invited_by: {
                         type: "text", 
                                            label: "Invited By", 
                                            required: true, 
                                            editable: false, 
                                            rule: "uuid" 
 },                        
                                invitee_email: {
                         type: "email", 
                                            label: "Invitee Email", 
                                            required: true, 
                                            editable: true, 
                                            maxLength: 255, 
                                            rule: "email" 
 },                        
                                invitee_id: {
                         type: "text", 
                                            label: "Invitee ID", 
                                            required: false, 
                                            editable: false, 
                                            rule: "uuid" 
 },                        
                                status: {
                         type: "select", 
                                            label: "Status", 
                                            required: false, 
                                            editable: true, 
                                            options: ["Pending", 
                                            "Accepted", 
                                            "Declined"], 
                                            defaultValue: "Pending" 
 },                        
                                sent_date: {
                         type: "datetime", 
                                            label: "Sent Date", 
                                            required: false, 
                                            editable: false 
 },                        
                              };

export type InvitationFormValues = Partial<Record<keyof typeof InvitationModel, 
              string | number | boolean | null>>;
