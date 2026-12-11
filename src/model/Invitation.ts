/**
 * File: Invitation.ts
 * Project: BonFirio
 *
 * Description:
 * Defines the model and form metadata for invitations
 * associated with an event.
 *
 * Invitations identify participants invited to an event
 * and maintain their current RSVP status.
 *
 * Database Collection:
 *   invitations
 *
 * Record Identification:
 *   id           - Unique invitation identifier.
 *   organizer_id - Event owner identifier.
 *   event_id     - Associated event identifier.
 *   user_id      - Invited participant identifier.
 *   invited_by   - User who issued the invitation.
 *
 * RSVP Status:
 *   1 - Pending.
 *   2 - Going.
 *   3 - Not Going.
 *
 * Database relationships and access permissions must
 * be enforced through application validation and
 * database security rules.
 */
import UsersAPI from "@/API/UsersAPI";
import EventsAPI from "@/API/EventsAPI";

export const InvitationModel =
{
       id:
       {
              type: "text",
              label: "Invitation ID",
              required: false,
              editable: false,
              hidden: true
       },

       organizer_id:
       {
              type: "text",
              label: "Organizer ID",
              required: true,
              editable: false
       },

       event_id:
       {
              type: "select",
              label: "Event ID",
              required: true,
              editable: false,
              query: EventsAPI.getEventOptions
       },

       user_id:
       {
              type: "select",
              label: "Invited User",
              required: true,
              editable: false,
              query: UsersAPI.getUserOptions
       },

       invited_by:
       {
              type: "select",
              label: "Invited By",
              required: true,
              editable: true,
              query: UsersAPI.getUserOptions
       },

       invitee_email:                     //TODO link this with the above change event.  
       {
              type: "email",
              label: "Invitee Email",
              required: true,
              editable: true,
              maxLength: 255,
              rule: "email"
       },

       rsvp_status:
       {
              type: "select",
              label: "RSVP Status",
              required: true,
              editable: true,
              defaultValue: 1,
              options:
                     [
                            {
                                   value: 1,
                                   label: "Pending"
                            },
                            {
                                   value: 2,
                                   label: "Going"
                            },
                            {
                                   value: 3,
                                   label: "Not Going"
                            }
                     ]
       },

       sent_date:
       {
              type: "datetime",
              label: "Sent Date",
              required: false,
              editable: false
       }
};

export type InvitationFormValues = Partial<
       Record<
              keyof typeof InvitationModel,
              string | number | boolean | Date | null
       >
>;