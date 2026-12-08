/**
 * File: EventTypesAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides event type management using DBWrapper.
 * Retired event types are retained as inactive records.
 * Event type identifiers are sequential integers.
 */
import DBWrapper from "../components/lib/DBWrapFirebase";

export interface EventTypeRecord
{
    event_type_id: number;
    name: string | null;
    description: string;
    icon_name: string;
    is_active: boolean;
}

class EventTypesAPI
{
    /** Retrieves active event types by default, ordered by name. */
    public static async getEventTypes(includeInactive: boolean = false): Promise<EventTypeRecord[]>
    {
        const filters: Record<string, unknown> = {};

        if (!includeInactive)
        {
            filters.is_active = true;
        }

        const records = await DBWrapper.select("event_type", filters, "name", true);
        return records as unknown as EventTypeRecord[];
    }

    /** Retrieves an event type by its identifier. */
    public static async getEventType(eventTypeId: number): Promise<EventTypeRecord | null>
    {
        const records = await DBWrapper.select("event_type", { event_type_id: eventTypeId });
        let record: EventTypeRecord | null = null;

        if (records.length > 0)
        {
            record = records[0] as unknown as EventTypeRecord;
        }

        return record;
    }

    /** Creates an event type with the next sequential identifier. */
    public static async createEventType(values: Omit<EventTypeRecord, "event_type_id" | "is_active">): Promise<EventTypeRecord[]>
    {
        const eventTypeId = await this.generateEventTypeId();
        const record = { ...values, event_type_id: eventTypeId, is_active: true };
        const records = await DBWrapper.insert("event_type", record, String(eventTypeId));
        return records as unknown as EventTypeRecord[];
    }

    /** Updates an existing event type without changing its identifier. */
    public static async updateEventType(eventTypeId: number, values: Partial<Omit<EventTypeRecord, "event_type_id">>): Promise<EventTypeRecord[]>
    {
        const records = await DBWrapper.update("event_type", values, { event_type_id: eventTypeId });
        return records as unknown as EventTypeRecord[];
    }

    /** Deactivates an event type without deleting its record. */
    public static async deactivateEventType(eventTypeId: number): Promise<EventTypeRecord[]>
    {
        const records = await this.updateEventType(eventTypeId, { is_active: false });
        return records;
    }

    /** Reactivates an existing event type. */
    public static async activateEventType(eventTypeId: number): Promise<EventTypeRecord[]>
    {
        const records = await this.updateEventType(eventTypeId, { is_active: true });
        return records;
    }

    /** Generates the next numeric event type identifier. */
    private static async generateEventTypeId(): Promise<number>
    {
        const records = await DBWrapper.select("event_type");
        let eventTypeId = 0;

        for (const record of records)
        {
            const id = Number(record.event_type_id);

            if (id > eventTypeId)
            {
                eventTypeId = id;
            }
        }

        eventTypeId++;
        return eventTypeId;
    }

        /**
         * getEventTypeOptions()
         * Retrieves active event types for selection controls.
         *
         * @returns Array of event type selection options.
         */
        public static async getEventTypeOptions(): Promise<
            { label: string; value: string }[]
        >
        {
            const options = await DBWrapper.selectOptions(
                "event_type",
                "event_type_id",
                "name",
                { is_active: true }
            );

            return options;
        }
}



export default EventTypesAPI;
