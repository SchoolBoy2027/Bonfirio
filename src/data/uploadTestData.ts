/**
 * File: UploadTestData.ts
 * Project: BonFirio
 * Description: Tests feature API creation methods and remaps seed IDs.
 * Run once after database initialization and authorization.
 */
import UsersAPI from "../API/UsersAPI";
import EventTypeAPI from "../API/EventTypesAPI";
import EventsAPI from "../API/EventsAPI";
import InvitationAPI from "../API/InvitationAPI";
import ExpenseAPI from "../API/ExpenseAPI";
import ChoresAPI from "../API/ChoresAPI";
import ToDoAPI from "../API/ToDoAPI";
import {
    testUsers, testEventTypes, testEvents, testInvitations,
    testEventExpenses, testChores, testToDos
} from "./testData";

class UploadTestData
{
    /**
     * Reads the identifier returned by a successful API insertion.
     */
    private static getId(records: readonly unknown[], field: string): string
    {
        const record = records[0] as Record<string, unknown> | undefined;
        const id = record?.[field];
        if (records.length !== 1 || typeof id !== "string" || id === "")
        {
            throw new Error(`API did not return one record with ${field}.`);
        }
        return id;
    }

    /** Resolves an original foreign key to its newly generated value. */
    private static resolve(ids: Map<string, string>, oldId: string): string
    {
        const id = ids.get(oldId);
        if (id === undefined)
        {
            throw new Error(`Missing ID mapping: ${oldId}`);
        }
        return id;
    }

    /** Uploads records in dependency order and updates the imported arrays. */
    public static async upload(): Promise<void>
    {
        const userIds = new Map<string, string>();
        const eventIds = new Map<string, string>();
        const eventTypeIds = new Map<string, string>();
        const invitationIds = new Map<string, string>();
        const expenseIds = new Map<string, string>();
        const choreIds = new Map<string, string>();
        const todoIds = new Map<string, string>();

        for (const record of testUsers)
        {
            const { user_id, ...values } = record;
            const created = await UsersAPI.createUser(values);
            const id = this.getId(created, "user_id");
            userIds.set(user_id, id);
            record.user_id = id;
        }
        console.log(`Users uploaded: ${userIds.size}`);

        for (const record of testEventTypes)
        {
            // Lookup IDs are supplied; no automatic generator was defined for event types.
            const created = await EventTypeAPI.createEventType({ ...record });
            const id = this.getId(created, "id");
            eventTypeIds.set(record.id, id);
            record.id = id;
        }
        console.log(`Event types uploaded: ${eventTypeIds.size}`);

        for (const record of testEvents)
        {
            const { event_id, ...values } = record;
            values.organizer_id = this.resolve(userIds, values.organizer_id);
            if (values.event_type !== null)
            {
                values.event_type = this.resolve(eventTypeIds, values.event_type);
            }
            const created = await EventsAPI.createEvent(values);
            const id = this.getId(created, "event_id");
            eventIds.set(event_id, id);
            Object.assign(record, values, { event_id: id });
        }
        console.log(`Events uploaded: ${eventIds.size}`);

        for (const record of testInvitations)
        {
            const { id, rsvp_status, ...values } = record;
            values.organizer_id = this.resolve(userIds, values.organizer_id);
            values.event_id = this.resolve(eventIds, values.event_id);
            values.invited_by = this.resolve(userIds, values.invited_by);
            if (values.user_id !== null)
            {
                values.user_id = this.resolve(userIds, values.user_id);
            }
            const created = await InvitationAPI.createInvitation(values);
            const newId = this.getId(created, "id");
            invitationIds.set(id, newId);
            Object.assign(record, values, { id: newId, rsvp_status: 1 });
            if (rsvp_status !== 1)
            {
                const updated = await InvitationAPI.updateInvitation(
                    values.organizer_id, values.event_id, newId, { rsvp_status }
                );
                if (this.getId(updated, "id") !== newId)
                {
                    throw new Error(`Invitation update returned an unexpected ID: ${newId}`);
                }
                record.rsvp_status = rsvp_status;
            }
        }
        console.log(`Invitations uploaded: ${invitationIds.size}`);

        for (const record of testEventExpenses)
        {
            const { id, ...values } = record;
            values.organizer_id = this.resolve(userIds, values.organizer_id);
            values.event_id = this.resolve(eventIds, values.event_id);
            if (values.user_id !== null)
            {
                values.user_id = this.resolve(userIds, values.user_id);
            }
            const created = await ExpenseAPI.createExpense(values);
            const newId = this.getId(created, "id");
            expenseIds.set(id, newId);
            Object.assign(record, values, { id: newId });
        }
        console.log(`EventExpenses uploaded: ${expenseIds.size}`);

        for (const record of testChores)
        {
            const { id, ...values } = record;
            values.organizer_id = this.resolve(userIds, values.organizer_id);
            values.event_id = this.resolve(eventIds, values.event_id);
            if (values.user_id !== null)
            {
                values.user_id = this.resolve(userIds, values.user_id);
            }
            const created = await ChoresAPI.createChore(values);
            const newId = this.getId(created, "id");
            choreIds.set(id, newId);
            Object.assign(record, values, { id: newId });
        }
        console.log(`Chores uploaded: ${choreIds.size}`);

        for (const record of testToDos)
        {
            const { id, ...values } = record;
            values.organizer_id = this.resolve(userIds, values.organizer_id);
            values.event_id = this.resolve(eventIds, values.event_id);
            if (values.user_id !== null)
            {
                values.user_id = this.resolve(userIds, values.user_id);
            }
            const created = await ToDoAPI.createToDo(values);
            const newId = this.getId(created, "id");
            todoIds.set(id, newId);
            Object.assign(record, values, { id: newId });
        }
        console.log(`ToDos uploaded: ${todoIds.size}`);

        console.log("Test data upload complete.", {
            userIds, eventTypeIds, eventIds, invitationIds,
            expenseIds, choreIds, todoIds
        });
    }
}

export default UploadTestData;
