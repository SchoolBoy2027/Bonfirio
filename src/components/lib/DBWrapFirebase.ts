/**
 * File: DBWrapFirebase.ts
 *
 * Description:
 * General-purpose database wrapper for Firebase Cloud Firestore.
 * Provides a reusable interface for database CRUD operations
 * without exposing Firebase implementation details to the
 * calling application.
 *
 * Features:
 * - Centralized database initialization
 * - Automatic or supplied document IDs
 * - Multiple equality filters
 * - Optional ascending or descending sorting
 * - Insert, select, update and delete operations
 * - Protection against duplicate document insertion
 * - Protection against unfiltered updates and deletes
 * - Automatic conversion of Firebase timestamps to Date objects
 * - Support for timestamp conversion within nested objects and arrays
 * - Application-independent implementation
 *
 * External Dependencies:
 * - Firebase JS SDK (firebase)
 *
 * Installation:
 * For Expo React Native projects, run from the project root:
 *
 *     npx expo install firebase
 *
 * For other JavaScript or TypeScript projects, run:
 *
 *     npm install firebase
 *
 * Internal Dependencies:
 * - DateUtils.ts
 *   Provides centralized date and timestamp conversion.
 *   Must reside in the same library folder as DBWrapFirebase.ts.
 *   Requires the timestampToDate(timestamp: number) method.
 *   No additional package installation is required.
 *
 * Configuration:
 * - Requires a Firebase project with Cloud Firestore enabled.
 * - Firebase configuration must be supplied through initialize().
 * - Application-specific configuration should be maintained in
 *   DBWrapConfigFirebase.ts.
 * - Appropriate Firestore security rules must be configured.
 */

import {
    FirebaseOptions,
    getApp,
    getApps,
    initializeApp
} from "firebase/app";

import {
    collection,
    doc,
    DocumentData,
    Firestore,
    getDocs,
    getFirestore,
    orderBy,
    query,
    QueryConstraint,
    setDoc,
    Timestamp,
    where,
    writeBatch
} from "firebase/firestore";

import DateUtils from "./DateUtils";
import { firebaseConfig } from "./DBWrapConfigFirebase";

type DBRecord = Record<string, unknown>;

export interface DBJoin {
    table: string;
    localKey: string;
    foreignKey: string;
    alias: string;
    columns?: string[];
}

class DBWrapFirebase {
    private static db: Firestore;

    /**
     * Initialize the Firebase database connection.
     *
     * @param config Firebase application configuration.
     */
    public static initialize(config: FirebaseOptions): void {
        let app;

        if (getApps().length === 0) {
            app = initializeApp(config);
        }
        else {
            app = getApp();
        }

        this.db = getFirestore(app);
    }

    /**
     * Insert a record into a collection.
     *
     * Uses the supplied document ID when provided.
     * Otherwise, Firebase generates a document ID.
     *
     * @param table Collection name.
     * @param values Record values.
     * @param documentId Optional document ID.
     * @returns Array containing the inserted record.
     */
    public static async insert(
        table: string,
        values: DBRecord,
        documentId: string = ""
    ): Promise<DBRecord[]> {
        const db = this.getDatabase();
        const tableRef = collection(db, table);

        let documentRef;

        if (documentId === "") {
            documentRef = doc(tableRef);
        }
        else {
            documentRef = doc(tableRef, documentId);
        }

        const record =
        {
            ...values,
            id: documentRef.id
        };

        await setDoc(documentRef, record);

        return [record];
    }

    /**
     * Select records matching supplied field values.
     *
     * @param table Collection name.
     * @param filters Field names and matching values.
     * @param orderByField Optional sorting field.
     * @param ascending Sort direction.
     * @returns Array of matching records.
     */
    public static async select(
        table: string,
        filters: DBRecord = {},
        orderByField: string = "",
        ascending: boolean = true
    ): Promise<DBRecord[]> {
        const db = this.getDatabase();
        const tableRef = collection(db, table);
        const constraints = this.buildFilters(filters);

        if (orderByField !== "") {
            let direction: "asc" | "desc" = "asc";

            if (!ascending) {
                direction = "desc";
            }

            constraints.push(
                orderBy(orderByField, direction)
            );
        }

        const dbQuery = query(tableRef, ...constraints);
        const snapshot = await getDocs(dbQuery);

        const records: DBRecord[] = [];

        for (const document of snapshot.docs) {
            const record =
            {
                ...document.data(),
                id: document.id
            };

            records.push(this.convertRecord(record));
        }

        return records;
    }

        /**
         * selectOptions()
         * Retrieves records as label/value pairs for selection controls.
         *
         * Records are filtered using the supplied conditions and
         * sorted alphabetically by the label field.
         *
         * @param table - Collection or table name.
         * @param valueField - Field containing the stored value.
         * @param labelField - Field containing the displayed label.
         * @param filters - Optional record selection conditions.
         * @returns Array of label/value objects.
         */
        public static async selectOptions(
            table: string,
            valueField: string,
            labelField: string,
            filters: Record<string, unknown> = {}
        ): Promise<{ label: string; value: string }[]>
        {
            const records = await this.select(
                table,
                filters,
                labelField,
                true
            );

            const options = records.map((record) =>
            {
                return {
                    label: String(record[labelField] ?? ""),
                    value: String(record[valueField] ?? "")
                };
            });

            return options;
        }


    /**
     * Select records with associated records from related collections.
     *
     * Provides LEFT JOIN behavior for document databases.
     * Primary records are retained when no related record exists.
     *
     * Related records are cached during the operation to prevent
     * repeated database queries for the same relationship value.
     *
     * @param table Primary collection name.
     * @param filters Field names and matching values.
     * @param joins Array of relationship definitions.
     * @param orderByField Optional sorting field.
     * @param ascending Sort direction.
     * @returns Array of records containing related records.
     */
    public static async selectLJoin(
        table: string,
        filters: DBRecord = {},
        joins: DBJoin[] = [],
        orderByField: string = "",
        ascending: boolean = true
    ): Promise<DBRecord[]> {
        const records = await this.select(
            table,
            filters,
            orderByField,
            ascending
        );

        for (const join of joins) {
            const cache = new Map<unknown, DBRecord | null>();

            for (const record of records) {
                const localValue = record[join.localKey];

                let relatedRecord: DBRecord | null = null;

                if (localValue !== null && localValue !== undefined) {
                    if (!cache.has(localValue)) {
                        const relatedRecords = await this.select(
                            join.table,
                            {
                                [join.foreignKey]: localValue
                            }
                        );

                        if (relatedRecords.length > 0) {
                            relatedRecord = relatedRecords[0];

                            if (join.columns && join.columns.length > 0) {
                                const selectedColumns: DBRecord = {};

                                for (const column of join.columns) {
                                    selectedColumns[column] =
                                        relatedRecord[column];
                                }

                                relatedRecord = selectedColumns;
                            }
                        }

                        cache.set(localValue, relatedRecord);
                    }

                    relatedRecord = cache.get(localValue) ?? null;
                }

                record[join.alias] = relatedRecord;
            }
        }

        return records;
    }

    /**
     * Update records matching supplied field values.
     *
     * @param table Collection name.
     * @param values Fields and replacement values.
     * @param filters Field names and matching values.
     * @returns Array of updated records.
     */
    public static async update(
        table: string,
        values: DBRecord,
        filters: DBRecord
    ): Promise<DBRecord[]> {
        if (Object.keys(filters).length === 0) {
            throw new Error(
                "Update requires at least one filter."
            );
        }

        if (Object.prototype.hasOwnProperty.call(values, "id")) {
            throw new Error(
                "Document IDs cannot be updated."
            );
        }

        const db = this.getDatabase();
        const tableRef = collection(db, table);
        const constraints = this.buildFilters(filters);

        const dbQuery = query(tableRef, ...constraints);
        const snapshot = await getDocs(dbQuery);

        const records: DBRecord[] = [];
        const batch = writeBatch(db);

        for (const document of snapshot.docs) {
            batch.update(
                document.ref,
                values as DocumentData
            );

            const record =
            {
                ...document.data(),
                ...values,
                id: document.id
            };

            records.push(this.convertRecord(record));
        }

        if (records.length > 0) {
            await batch.commit();
        }

        return records;
    }

    /**
     * Delete records matching supplied field values.
     *
     * @param table Collection name.
     * @param filters Field names and matching values.
     * @returns Array of deleted records.
     */
    public static async delete(
        table: string,
        filters: DBRecord
    ): Promise<DBRecord[]> {
        if (Object.keys(filters).length === 0) {
            throw new Error(
                "Delete requires at least one filter."
            );
        }

        const db = this.getDatabase();
        const tableRef = collection(db, table);
        const constraints = this.buildFilters(filters);

        const dbQuery = query(tableRef, ...constraints);
        const snapshot = await getDocs(dbQuery);

        const records: DBRecord[] = [];
        const batch = writeBatch(db);

        for (const document of snapshot.docs) {
            batch.delete(document.ref);

            const record =
            {
                ...document.data(),
                id: document.id
            };

            records.push(this.convertRecord(record));
        }

        if (records.length > 0) {
            await batch.commit();
        }

        return records;
    }

    /**
     * Convert record filters into Firebase query constraints.
     *
     * @param filters Field names and matching values.
     * @returns Array of query constraints.
     */
    private static buildFilters(
        filters: DBRecord
    ): QueryConstraint[] {
        const constraints: QueryConstraint[] = [];

        for (const [column, value] of Object.entries(filters)) {
            constraints.push(
                where(column, "==", value)
            );
        }

        return constraints;
    }

    /**
     * Convert Firebase-specific record values into standard JavaScript values.
     *
     * @param record Database record.
     * @returns Converted database record.
     */
    private static convertRecord(record: DBRecord): DBRecord {
        const converted: DBRecord = {};

        for (const [key, value] of Object.entries(record)) {
            converted[key] = this.convertDates(value);
        }

        return converted;
    }

    /**
     * Convert Firebase timestamps into JavaScript Date objects.
     * Supports nested objects and arrays.
     *
     * @param value Database field value.
     * @returns Converted field value.
     */
    private static convertDates(value: unknown): unknown {
        let result: unknown = value;

        if (value instanceof Timestamp) {
            result = DateUtils.timestampToDate(value.toMillis());
        }
        else if (
            value !== null &&
            typeof value === "object" &&
            "seconds" in value &&
            "nanoseconds" in value &&
            typeof value.seconds === "number" &&
            typeof value.nanoseconds === "number"
        ) {
            const milliseconds =
                (value.seconds * 1000) +
                (value.nanoseconds / 1000000);

            result = DateUtils.timestampToDate(milliseconds);
        }
        else if (Array.isArray(value)) {
            const converted: unknown[] = [];

            for (const item of value) {
                converted.push(this.convertDates(item));
            }

            result = converted;
        }
        else if (
            value !== null &&
            typeof value === "object" &&
            Object.getPrototypeOf(value) === Object.prototype
        ) {
            result = this.convertRecord(value as DBRecord);
        }

        return result;
    }

    /**
     * Retrieve the initialized database connection.
     *
     * @returns Firebase database connection.
     */
    private static getDatabase(): Firestore {
        if (!this.db) {
            this.initialize(firebaseConfig);
        }

        return this.db;
    }

    /**
     * generateRecordId()
     * Generates a sequential record identifier based on
     * the collection name, organizer ID, and current date.
     *
     * Format: prefix.organizer_id.YYMMDD.###
     *
     * The sequence increments independently for each
     * collection, organizer, and calendar date.
     *
     * @param table Database collection name.
     * @param organizerId Organizer's user identifier.
     * @returns Generated record identifier.
     */
    public static async generateRecordId(
        table: string,
        organizerId: string
    ): Promise<string> {
        const prefixes: Record<string, string> =
        {
            events: "evt",
            expenses: "exp",
            todos: "todo",
            invitations: "inv",
            locations: "loc",
            chores: "chr"
        };

        const prefix = prefixes[table];

        if (!prefix) {
            throw new Error(`Unsupported table: ${table}`);
        }

        const currentDate = DateUtils.currentDate();
        const shortDate = currentDate.substring(2);
        const dateStr = shortDate.replace(/-/g, "");

        const baseId = `${prefix}.${organizerId}.${dateStr}.`;

        const records = await this.select(
            table,
            {
                organizer_id: organizerId
            }
        );

        let sequence = 0;

        for (const record of records) {
            const recordId = String(record.id);

            if (recordId.startsWith(baseId)) {
                const recordSequence = Number(
                    recordId.substring(baseId.length)
                );

                if (recordSequence > sequence) {
                    sequence = recordSequence;
                }
            }
        }

        sequence++;

        if (sequence > 999) {
            throw new Error(`Record sequence exceeded for ${baseId}`);
        }

        const recordId = baseId + String(sequence).padStart(3, "0");

        return recordId;
    }

}

export default DBWrapFirebase;