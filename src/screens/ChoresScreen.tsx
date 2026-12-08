/**
 * File: ChoresScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages chore records for a selected
 * event or records assigned to the current user
 * across all events.
 *
 * Features:
 * - Supports optional event_id.
 * - Supports event organizer and participant views.
 * - Displays user-specific chores across events.
 * - Adds, updates, and deletes chore records.
 * - Updates chore completion status.
 * - Supports assigned users and due dates.
 * - Loads user records for assigned-user name resolution.
 * - Delegates filtering and sorting to ChoreList.
 * - Supports test data and Firebase integration.
 *
 * Database:
 * ChoresAPI -> DBWrapper -> Firebase
 */

import { useEffect, useState } from "react";

import {
    Alert,
    Pressable,
    Text,
    View
} from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

import DateUtils from "@/components/lib/DateUtils";
import CardDeck from "@/components/lib/CardDeck";

import ChoreList from "@/components/Chore/Output/ChoreList";
import ChoreForm from "@/components/Chore/Manage/ChoreForm";

import ChoresAPI from "../API/ChoresAPI";
import EventsAPI from "../API/EventsAPI";
import UsersAPI from "../API/UsersAPI";

import appStyles from "@/constants/appStyles";

import {
    testEvents,
    testChores,
    testUsers
} from "@/data/testData";

import type {
    EventRecord,
    EventChoreRecord,
    UserRecord
} from "@/model/dbSchema";

/**
 * ChoresScreenProps
 *
 * Defines the navigation properties supplied to
 * ChoresScreen through the application navigator.
 */
type ChoresScreenProps =
    NativeStackScreenProps<RootStackParamList, "ChoresScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = false;

/**
 * ChoresScreen
 *
 * Displays and manages chore records according to
 * the current user and optional event identifier.
 *
 * Delegates filtering, sorting, assigned-user name
 * resolution, and card generation to ChoreList.
 *
 * @param props Navigation screen properties.
 * @returns React Native chores screen component.
 */
const ChoresScreen = ({ route }: ChoresScreenProps) =>
{
    const { event_id, event_name, user_id } = route.params;

    const hasEvent = Boolean(
        event_id && event_id !== "None"
    );

    const [chores, setChores] =
        useState<EventChoreRecord[]>([]);

    const [users, setUsers] =
        useState<UserRecord[]>([]);

    const [organizerId, setOrganizerId] =
        useState<string>("");

    const [showForm, setShowForm] =
        useState<boolean>(false);

    const [selectedChore, setSelectedChore] =
        useState<EventChoreRecord | undefined>(undefined);

    /**
     * Reloads chore records when the selected event
     * or current user changes.
     */
    useEffect(() =>
    {
        loadChores();
    }, [event_id, user_id]);

    /**
     * loadChores
     *
     * Loads chore records according to the current
     * navigation context.
     *
     * When an event identifier is provided, loads
     * all chores associated with that event.
     *
     * Otherwise, loads chores assigned to the current
     * user across all events.
     *
     * ChoreList determines which records are displayed
     * according to the user's organizer status.
     *
     * Also loads user records for assigned-user
     * name resolution.
     *
     * Supports both local test data and Firebase.
     *
     * @returns Promise<void>
     */
    const loadChores = async (): Promise<void> =>
    {
        let choreData: EventChoreRecord[] = [];
        let userData: UserRecord[] = [];
        let event: EventRecord | null = null;

        try
        {
            if (useTestData)
            {
                userData = testUsers;

                if (hasEvent)
                {
                    event = testEvents.find((record) =>
                    {
                        return record.event_id === event_id;
                    }) ?? null;

                    if (event)
                    {
                        const eventOrganizerId =
                            event.organizer_id;

                        choreData = testChores.filter((chore) =>
                        {
                            return (
                                chore.event_id === event_id &&
                                chore.organizer_id === eventOrganizerId
                            );
                        });
                    }
                }
                else if (user_id)
                {
                    choreData = testChores.filter((chore) =>
                    {
                        return chore.user_id === user_id;
                    });
                }
            }
            else
            {
                userData =
                    await UsersAPI.getUsers() as unknown as UserRecord[];

                if (hasEvent && event_id)
                {
                    event = await EventsAPI.getEvent(event_id);

                    if (event)
                    {
                        choreData = await ChoresAPI.getChores(
                            event.organizer_id,
                            event_id
                        );
                    }
                }
                else if (user_id)
                {
                    choreData =
                        await ChoresAPI.getUserChores(user_id);
                }
            }

            setOrganizerId(event?.organizer_id ?? "");
            setUsers(userData);
            setChores(choreData);

            console.log("Current User:", user_id);
            console.log("Event ID:", event_id);
            console.log("Organizer ID:", event?.organizer_id);
            console.log("Chores Loaded:", choreData.length);
        }
        catch (error)
        {
            console.error("Error loading chores:", error);

            Alert.alert(
                "Error",
                "Unable to load chores."
            );
        }
    };

    /**
     * getChore
     *
     * Retrieves a chore record from the currently
     * loaded collection using its identifier.
     *
     * @param choreId Chore record identifier.
     * @returns Matching chore record or undefined.
     */
    const getChore = (
        choreId: string
    ): EventChoreRecord | undefined =>
    {
        const chore = chores.find((record) =>
        {
            return record.id === choreId;
        });

        return chore;
    };

    /**
     * handleChorePress
     *
     * Retrieves the selected chore record and opens
     * ChoreForm for modification.
     *
     * @param choreId Chore record identifier.
     * @returns void
     */
    const handleChorePress = (choreId: string): void =>
    {
        const chore = getChore(choreId);

        if (chore)
        {
            setSelectedChore(chore);
            setShowForm(true);
        }
    };

    /**
     * handleAddChore
     *
     * Opens ChoreForm for creating a new chore record
     * associated with the selected event.
     *
     * @returns void
     */
    const handleAddChore = (): void =>
    {
        if (hasEvent && organizerId)
        {
            setSelectedChore(undefined);
            setShowForm(true);
        }
        else if (!hasEvent)
        {
            // TODO: Display a list of events in which
            // the current user is participating or organizing.
            //
            // TODO: Allow the user to select an event
            // and initialize ChoreForm using the selected
            // event_id and organizer_id.

            Alert.alert(
                "Select Event",
                "Event selection will be available in a future update."
            );
        }
        else
        {
            Alert.alert(
                "Error",
                "Unable to identify the event organizer."
            );
        }
    };

    /**
     * handleCancel
     *
     * Closes ChoreForm, clears the selected record,
     * and returns to the chore list.
     *
     * @returns void
     */
    const handleCancel = (): void =>
    {
        setSelectedChore(undefined);
        setShowForm(false);
    };

    /**
     * handleSubmit
     *
     * Creates or updates a chore record using validated
     * values supplied by ChoreForm.
     *
     * Converts date and Boolean form values into their
     * corresponding database field types.
     *
     * Supports both local test data and Firebase.
     *
     * @param values Validated chore form values.
     * @returns Promise<void>
     */
    const handleSubmit = async (
        values: Record<string, string>
    ): Promise<void> =>
    {
        let dueDate: Date | null = null;

        if (values.due_date)
        {
            dueDate =
                DateUtils.stringToDate(values.due_date);
        }

        const choreValues =
        {
            title: values.title,
            description: values.description || null,
            user_id: values.user_id || null,
            due_date: dueDate,
            isDone: values.isDone === "true"
        };

        try
        {
            if (selectedChore)
            {
                if (useTestData)
                {
                    const updatedChore: EventChoreRecord =
                    {
                        ...selectedChore,
                        ...choreValues
                    };

                    setChores((previousChores) =>
                    {
                        return previousChores.map((chore) =>
                        {
                            let record = chore;

                            if (chore.id === updatedChore.id)
                            {
                                record = updatedChore;
                            }

                            return record;
                        });
                    });
                }
                else
                {
                    await ChoresAPI.updateChore(
                        selectedChore.organizer_id,
                        selectedChore.event_id,
                        selectedChore.id,
                        choreValues
                    );

                    await loadChores();
                }
            }
            else if (hasEvent && event_id && organizerId)
            {
                const newChoreValues =
                {
                    organizer_id: organizerId,
                    event_id: event_id,
                    ...choreValues
                };

                if (useTestData)
                {
                    const newChore: EventChoreRecord =
                    {
                        id: String(DateUtils.currentTimestamp()),
                        ...newChoreValues
                    };

                    setChores((previousChores) =>
                    {
                        return [...previousChores, newChore];
                    });
                }
                else
                {
                    await ChoresAPI.createChore(
                        newChoreValues
                    );

                    await loadChores();
                }
            }
            else
            {
                throw new Error("An event must be selected.");
            }

            handleCancel();
        }
        catch (error)
        {
            console.error("Error saving chore:", error);

            Alert.alert(
                "Error",
                "Unable to save chore."
            );
        }
    };

    /**
     * handleComplete
     *
     * Updates the completion status of a chore record.
     *
     * Receives the requested Boolean status from
     * the checkbox displayed by ChoreItem.
     *
     * Supports both local test data and Firebase.
     *
     * @param choreId Chore record identifier.
     * @param isDone Requested completion status.
     * @returns Promise<void>
     */
    const handleComplete = async (
        choreId: string,
        isDone: boolean
    ): Promise<void> =>
    {
        const chore = getChore(choreId);

        try
        {
            if (chore)
            {
                if (useTestData)
                {
                    setChores((previousChores) =>
                    {
                        return previousChores.map((record) =>
                        {
                            let updatedRecord = record;

                            if (record.id === choreId)
                            {
                                updatedRecord =
                                {
                                    ...record,
                                    isDone: isDone
                                };
                            }

                            return updatedRecord;
                        });
                    });
                }
                else
                {
                    await ChoresAPI.updateChore(
                        chore.organizer_id,
                        chore.event_id,
                        chore.id,
                        {
                            isDone: isDone
                        }
                    );

                    await loadChores();
                }
            }
        }
        catch (error)
        {
            console.error(
                "Error updating chore completion status:",
                error
            );

            Alert.alert(
                "Error",
                "Unable to update chore completion status."
            );
        }
    };

    /**
     * handleDelete
     *
     * Deletes a chore record using its organizer,
     * event, and chore identifiers.
     *
     * Supports both local test data and Firebase.
     *
     * Refreshes the chore list following successful
     * database deletion.
     *
     * @param choreId Chore record identifier.
     * @returns Promise<void>
     */
    const handleDelete = async (
        choreId: string
    ): Promise<void> =>
    {
        const chore = getChore(choreId);

        try
        {
            if (chore)
            {
                if (useTestData)
                {
                    setChores((previousChores) =>
                    {
                        return previousChores.filter((record) =>
                        {
                            return record.id !== choreId;
                        });
                    });
                }
                else
                {
                    await ChoresAPI.deleteChore(
                        chore.organizer_id,
                        chore.event_id,
                        chore.id
                    );

                    await loadChores();
                }

                handleCancel();
            }
        }
        catch (error)
        {
            console.error("Error deleting chore:", error);

            Alert.alert(
                "Error",
                "Unable to delete chore."
            );
        }
    };

    /**
     * Generates chore cards according to the current
     * user and optional event identifier.
     *
     * Filtering, sorting, and assigned-user name
     * resolution are handled by ChoreList.
     */
    const cards = ChoreList(
    {
        user_id: user_id ?? "",
        event_id: event_id,
        chores: chores,
        users: users,
        onCardPress: handleChorePress,
        onComplete: handleComplete,
        onDelete: handleDelete
    });

    /*
     * Initializes screen titles, empty-list messages,
     * and form identifiers according to the current
     * navigation context.
     */
    let screenTitle = "My Chores";
    let formOrganizerId = organizerId;
    let formEventId = event_id ?? "";
    let emptyMessage = "Please wait, a monster dish pile in your future?!?!?!";

    if (hasEvent)
    {
        screenTitle = `Chores for ${event_name}`;
    }

    /*
     * Uses the original record identifiers when
     * modifying an existing chore.
     *
     * Required when editing records from the
     * user-specific view across multiple events.
     */
    if (selectedChore)
    {
        formOrganizerId = selectedChore.organizer_id;
        formEventId = selectedChore.event_id;
    }

    // TODO: Populate assigned-user selection options
    // using participants associated with the event.

    // TODO: Implement permissions for creating,
    // modifying, assigning, and deleting chore records.

    // TODO: Display the associated event name
    // when viewing chores across multiple events.

    return (
        <View style={appStyles.container}>

            <Text style={appStyles.sectionTitle}>
                {screenTitle}
            </Text>

            {showForm && (
                <View>

                    <ChoreForm
                        organizer_id={formOrganizerId}
                        event_id={formEventId}
                        user_id={user_id ?? ""}
                        chore={selectedChore}
                        onSubmit={handleSubmit}
                        onDelete={handleDelete}
                    />

                    <Pressable
                        style={appStyles.toggleButton}
                        onPress={handleCancel}
                    >
                        <Text style={appStyles.toggleText}>
                            Cancel
                        </Text>
                    </Pressable>

                </View>
            )}

            {!showForm && (
                <>
                    {cards.length > 0 && (
                        <CardDeck
                            cards={cards}
                            listStyle={true}
                        />
                    )}

                    {cards.length === 0 && (
                        <Text style={appStyles.emptyText}>
                            {emptyMessage}
                        </Text>
                    )}

                    <Pressable
                        style={appStyles.addButton}
                        onPress={handleAddChore}
                    >
                        <Text style={appStyles.addButtonText}>
                            + Add Chore
                        </Text>
                    </Pressable>
                </>
            )}

        </View>
    );
};

export default ChoresScreen;