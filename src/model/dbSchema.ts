/**
 * File: dbSchema.ts
 * Project: BonFirio
 *
 * Description:
 * Centralized database record definitions for BonFirio.
 *
 * Defines the record structures used by application
 * models, feature APIs, screens, and test data.
 *
 * Database Collections:
 *   users
 *   events
 *   invitations
 *   expenses
 *   chores
 *   todos
 *   event_type
 *
 * Event Template Records:
 *   EventTaskTemplateRecord
 *   EventChoreTemplateRecord
 *   EventExpenseTemplateRecord
 *
 * Record Identification:
 *   All record identifiers are strings.
 *
 *   Users are identified by user_id.
 *   Events are identified by event_id.
 *   Event child records have independent identifiers
 *   and are associated with organizer_id and event_id.
 *
 * Date Handling:
 *   All date and time values use the TypeScript Date type.
 *   Database timestamp conversion is handled through
 *   DBWrapper and DateUtils.
 *
 * Database relationships and access permissions must
 * be enforced through application validation and
 * database security rules.
 */


/**
 * User record.
 *
 * Database Collection: users
 */
export interface UserRecord
{
    user_id: string;
    auth_id: string | null;
    first_name: string;
    last_name: string;
    nickname: string;
    email: string;
    phone: string | null;
    avatarImage?: string;
}


/**
 * Event record.
 *
 * Database Collection: events
 *
 * Location information is stored directly within
 * the event record.
 */
export interface EventRecord
{
    event_id: string;
    organizer_id: UserRecord["user_id"];
    title: string;
    description: string | null;
    start_date: Date;
    end_date: Date;
    location_name: string | null;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
    event_type: EventTypeRecord["id"];
    created_at: Date;
}


/**
 * Location record.
 *
 * Database Collection: events
 *
 * Represents location information retrieved from
 * an existing event record.
 *
 * This is not an independent database collection.
 */
export interface LocationRecord
{
    event_id: EventRecord["event_id"];
    organizer_id: UserRecord["user_id"];
    title: EventRecord["title"];
    description: EventRecord["description"];
    start_date: EventRecord["start_date"];
    end_date: EventRecord["end_date"];
    location_name: EventRecord["location_name"];
    address: EventRecord["address"];
    latitude: EventRecord["latitude"];
    longitude: EventRecord["longitude"];
    created_at: EventRecord["created_at"];
}


/**
 * Invitation record.
 *
 * Database Collection: invitations
 *
 * RSVP Status:
 *   1 - Pending.
 *   2 - Going.
 *   3 - Not Going.
 */
export interface InvitationRecord
{
    id: string;
    organizer_id: UserRecord["user_id"];
    event_id: EventRecord["event_id"];
    user_id: UserRecord["user_id"] | null;
    invited_by: UserRecord["user_id"];
    invitee_email: string;
    rsvp_status: number;
    sent_date: Date;
}


/**
 * Participant record.
 *
 * Represents a participant associated with an event.
 *
 * Participant information is derived from invitation
 * records and their RSVP status.
 */
export interface ParticipantRecord
{
    id: InvitationRecord["id"];
    organizer_id: UserRecord["user_id"];
    event_id: EventRecord["event_id"];
    user_id: UserRecord["user_id"] | null;
    user_name: UserRecord["nickname"] | null;
    rsvp_status: InvitationRecord["rsvp_status"];
}


/**
 * Event expense record.
 *
 * Database Collection: expenses
 *
 * Split Types:
 *   1 - Single payer.
 *   2 - Shared expense.
 */
export interface EventExpenseRecord
{
    id: string;
    organizer_id: UserRecord["user_id"];
    event_id: EventRecord["event_id"];
    user_id: UserRecord["user_id"];         //paid by
    title: string;
    description: string | null;
    assigned_to_user_id: string | null;     //assigned to
    amount: number;
    split_type: number;
    expense_date: Date;
}


/**
 * Event chore record.
 *
 * Database Collection: chores
 *
 * Chores represent activities to be performed
 * during an event.
 */
export interface EventChoreRecord
{
    id: string;
    organizer_id: UserRecord["user_id"];
    event_id: EventRecord["event_id"];
    user_id: UserRecord["user_id"] | null;
    title: string;
    description: string | null;
    due_date: Date | null;
    isDone: boolean;
}


/**
 * ToDo record.
 *
 * Database Collection: todos
 *
 * ToDo items represent tasks to be completed
 * prior to an event.
 */
export interface ToDoRecord
{
    id: string;
    organizer_id: UserRecord["user_id"];
    event_id: EventRecord["event_id"];
    user_id: UserRecord["user_id"] | null;
    user_name: UserRecord["nickname"] | null;
    task: string;
    description: string;
    dueDate: Date | null;
    isDone: boolean;
}


/**
 * Event type record.
 *
 * Database Collection: event_type
 *
 * Provides event classification and the associated
 * icon used throughout the application.
 */
export interface EventTypeRecord
{
    id: string;
    name: string | null;
    description: string;
    icon_name: string;
}


/**
 * Event task template record.
 *
 * Defines predefined ToDo items associated
 * with an event type.
 */
export interface EventTaskTemplateRecord
{
    id: string;
    taskName: string;
    description: string;
    eventType: EventTypeRecord["id"];
}


/**
 * Event chore template record.
 *
 * Defines predefined chores associated
 * with an event type.
 */
export interface EventChoreTemplateRecord
{
    id: string;
    choreTask: string;
    description: string;
    eventType: EventTypeRecord["id"];
}


/**
 * Event expense template record.
 *
 * Defines predefined expenses associated
 * with an event type.
 */
export interface EventExpenseTemplateRecord
{
    id: string;
    expenseName: string;
    description: string;
    amount: number;
    eventType: EventTypeRecord["id"];
}