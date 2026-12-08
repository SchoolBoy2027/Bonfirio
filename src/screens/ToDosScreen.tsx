/**
 * File: ToDosScreen.tsx
 * Project: BonFirio
 *
 * Description:
 * Displays and manages ToDo records for a selected
 * event or records assigned to the current user
 * across all events.
 *
 * Features:
 * - Supports optional event_id.
 * - Supports event organizer and participant views.
 * - Displays user-specific ToDos across events.
 * - Adds, updates, and deletes ToDo records.
 * - Updates ToDo completion status.
 * - Supports assigned users and due dates.
 * - Delegates filtering and sorting to ToDoList.
 * - Supports test data and Firebase integration.
 *
 * Database:
 * ToDoAPI -> DBWrapper -> Firebase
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
import { Ionicons } from "@expo/vector-icons";

import DateUtils from "@/components/lib/DateUtils";
import CardDeck from "@/components/lib/CardDeck";

import ToDoList from "@/components/ToDo/Output/ToDoList";
import ToDoForm from "@/components/ToDo/Manage/ToDoForm";

import ToDoAPI from "../API/ToDoAPI";
import EventsAPI from "../API/EventsAPI";
import UsersAPI from "../API/UsersAPI";

import appStyles from "@/constants/appStyles";

import {
    testEvents,
    testToDos,
    testUsers
} from "@/data/testData";

import type {
    EventRecord,
    ToDoRecord,
    UserRecord
} from "@/model/dbSchema";

/**
 * ToDosScreenProps
 *
 * Defines the navigation properties supplied to
 * ToDosScreen through the application navigator.
 */
type ToDosScreenProps =
    NativeStackScreenProps<RootStackParamList, "ToDoScreen">;

// Set to false when connecting to the database.
const useTestData: boolean = false;

/**
 * ToDosScreen
 *
 * Displays and manages ToDo records according to
 * the current user and optional event identifier.
 *
 * Delegates filtering, sorting, and card generation
 * to ToDoList.
 *
 * @param props Navigation screen properties.
 * @returns React Native ToDo screen component.
 */
const ToDosScreen = ({ route }: ToDosScreenProps) =>
{
    const { event_id, event_name, user_id } = route.params;

    const hasEvent = Boolean(
        event_id && event_id !== "None"
    );

    const [todos, setToDos] =
        useState<ToDoRecord[]>([]);

    const [users, setUsers] =
        useState<UserRecord[]>([]);

    const [organizerId, setOrganizerId] =
        useState<string>("");

    const [showForm, setShowForm] =
        useState<boolean>(false);

    const [selectedToDo, setSelectedToDo] =
        useState<ToDoRecord | undefined>(undefined);

    /**
     * Reloads ToDo records when the selected event
     * or current user changes.
     */
    useEffect(() =>
    {
        loadToDos();
    }, [event_id, user_id]);

    /**
     * loadToDos
     *
     * Loads ToDo records according to the current
     * navigation context.
     *
     * When an event identifier is provided, loads
     * all ToDos associated with that event.
     *
     * Otherwise, loads ToDos assigned to the current
     * user across all events.
     *
     * ToDoList determines which records are displayed
     * according to the user's organizer status.
     *
     * Supports both local test data and Firebase.
     *
     * @returns Promise<void>
     */
    const loadToDos = async (): Promise<void> =>
    {
        let todoData: ToDoRecord[] = [];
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

                        todoData = testToDos.filter((todo) =>
                        {
                            return (
                                todo.event_id === event_id &&
                                todo.organizer_id === eventOrganizerId
                            );
                        });
                    }
                }
                else if (user_id)
                {
                    todoData = testToDos.filter((todo) =>
                    {
                        return todo.user_id === user_id;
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
                        todoData = await ToDoAPI.getToDos(
                            event.organizer_id,
                            event_id
                        );
                    }
                }
                else if (user_id)
                {
                    todoData =
                        await ToDoAPI.getUserToDos(user_id);
                }
            }

            setOrganizerId(event?.organizer_id ?? "");
            setUsers(userData);
            setToDos(todoData);

            console.log("Current User:", user_id);
            console.log("Event ID:", event_id);
            console.log("Organizer ID:", event?.organizer_id);
            console.log("ToDos Loaded:", todoData.length);
        }
        catch (error)
        {
            console.error("Error loading ToDos:", error);

            Alert.alert(
                "Error",
                "Unable to load ToDos."
            );
        }
    };

    /**
     * getToDo
     *
     * Retrieves a ToDo record from the currently
     * loaded collection using its identifier.
     *
     * @param todoId ToDo record identifier.
     * @returns Matching ToDo record or undefined.
     */
    const getToDo = (
        todoId: string
    ): ToDoRecord | undefined =>
    {
        const todo = todos.find((record) =>
        {
            return record.id === todoId;
        });

        return todo;
    };

    /**
     * getUserName
     *
     * Retrieves the nickname associated with an
     * assigned user identifier.
     *
     * @param userId Assigned user identifier.
     * @returns User nickname or null.
     */
    const getUserName = (
        userId: string | null
    ): string | null =>
    {
        let userName: string | null = null;

        if (userId)
        {
            const user = users.find((record) =>
            {
                return record.user_id === userId;
            });

            if (user)
            {
                userName = user.nickname;
            }
        }

        return userName;
    };

    /**
     * handleToDoPress
     *
     * Retrieves the selected ToDo record and opens
     * ToDoForm for modification.
     *
     * @param todoId ToDo record identifier.
     * @returns void
     */
    const handleToDoPress = (todoId: string): void =>
    {
        const todo = getToDo(todoId);

        if (todo)
        {
            setSelectedToDo(todo);
            setShowForm(true);
        }
    };

    /**
     * handleAddToDo
     *
     * Opens ToDoForm for creating a new ToDo record
     * associated with the selected event.
     *
     * @returns void
     */
    const handleAddToDo = (): void =>
    {
        if (hasEvent && organizerId)
        {
            setSelectedToDo(undefined);
            setShowForm(true);
        }
        else if (!hasEvent)
        {
            // TODO: Display a list of events in which
            // the current user is participating or organizing.
            //
            // TODO: Allow the user to select an event
            // and initialize ToDoForm using the selected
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
     * Closes ToDoForm, clears the selected record,
     * and returns to the ToDo list.
     *
     * @returns void
     */
    const handleCancel = (): void =>
    {
        setSelectedToDo(undefined);
        setShowForm(false);
    };

    /**
     * handleSubmit
     *
     * Creates or updates a ToDo record using validated
     * values supplied by ToDoForm.
     *
     * Converts date and Boolean form values into their
     * corresponding database field types.
     *
     * Resolves the assigned user's nickname using
     * the existing user records.
     *
     * Supports both local test data and Firebase.
     *
     * @param values Validated ToDo form values.
     * @returns Promise<void>
     */
    const handleSubmit = async (
        values: Record<string, string>
    ): Promise<void> =>
    {
        let dueDate: Date | null = null;

        if (values.dueDate)
        {
            dueDate =
                DateUtils.stringToDate(values.dueDate);
        }

        const assignedUserId = values.user_id || null;

        const todoValues =
        {
            task: values.task,
            description: values.description,
            user_id: assignedUserId,
            user_name: getUserName(assignedUserId),
            dueDate: dueDate,
            isDone: values.isDone === "true"
        };

        try
        {
            if (selectedToDo)
            {
                if (useTestData)
                {
                    const updatedToDo: ToDoRecord =
                    {
                        ...selectedToDo,
                        ...todoValues
                    };

                    setToDos((previousToDos) =>
                    {
                        return previousToDos.map((todo) =>
                        {
                            let record = todo;

                            if (todo.id === updatedToDo.id)
                            {
                                record = updatedToDo;
                            }

                            return record;
                        });
                    });
                }
                else
                {
                    await ToDoAPI.updateToDo(
                        selectedToDo.organizer_id,
                        selectedToDo.event_id,
                        selectedToDo.id,
                        todoValues
                    );

                    await loadToDos();
                }
            }
            else if (hasEvent && event_id && organizerId)
            {
                const newToDoValues =
                {
                    organizer_id: organizerId,
                    event_id: event_id,
                    ...todoValues
                };

                if (useTestData)
                {
                    const newToDo: ToDoRecord =
                    {
                        id: String(DateUtils.currentTimestamp()),
                        ...newToDoValues
                    };

                    setToDos((previousToDos) =>
                    {
                        return [...previousToDos, newToDo];
                    });
                }
                else
                {
                    await ToDoAPI.createToDo(
                        newToDoValues
                    );

                    await loadToDos();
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
            console.error("Error saving ToDo:", error);

            Alert.alert(
                "Error",
                "Unable to save ToDo."
            );
        }
    };

    /**
     * handleComplete
     *
     * Updates the completion status of a ToDo record.
     *
     * Receives the requested Boolean status from
     * the checkbox displayed by ToDoItem.
     *
     * Supports both local test data and Firebase.
     *
     * @param todoId ToDo record identifier.
     * @param isDone Requested completion status.
     * @returns Promise<void>
     */
    const handleComplete = async (
        todoId: string,
        isDone: boolean
    ): Promise<void> =>
    {
        const todo = getToDo(todoId);

        try
        {
            if (todo)
            {
                if (useTestData)
                {
                    setToDos((previousToDos) =>
                    {
                        return previousToDos.map((record) =>
                        {
                            let updatedRecord = record;

                            if (record.id === todoId)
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
                    await ToDoAPI.updateToDo(
                        todo.organizer_id,
                        todo.event_id,
                        todo.id,
                        {
                            isDone: isDone
                        }
                    );

                    await loadToDos();
                }
            }
        }
        catch (error)
        {
            console.error(
                "Error updating ToDo completion status:",
                error
            );

            Alert.alert(
                "Error",
                "Unable to update ToDo completion status."
            );
        }
    };

    /**
     * handleDelete
     *
     * Deletes a ToDo record using its organizer,
     * event, and ToDo identifiers.
     *
     * Supports both local test data and Firebase.
     *
     * Refreshes the ToDo list following successful
     * database deletion.
     *
     * @param todoId ToDo record identifier.
     * @returns Promise<void>
     */
    const handleDelete = async (
        todoId: string
    ): Promise<void> =>
    {
        const todo = getToDo(todoId);

        try
        {
            if (todo)
            {
                if (useTestData)
                {
                    setToDos((previousToDos) =>
                    {
                        return previousToDos.filter((record) =>
                        {
                            return record.id !== todoId;
                        });
                    });
                }
                else
                {
                    await ToDoAPI.deleteToDo(
                        todo.organizer_id,
                        todo.event_id,
                        todo.id
                    );

                    await loadToDos();
                }

                handleCancel();
            }
        }
        catch (error)
        {
            console.error("Error deleting ToDo:", error);

            Alert.alert(
                "Error",
                "Unable to delete ToDo."
            );
        }
    };

    /**
     * Generates ToDo cards according to the current
     * user and optional event identifier.
     *
     * Filtering and sorting are handled by ToDoList.
     */
    const cards = ToDoList(
    {
        user_id: user_id ?? "",
        event_id: event_id,
        todos: todos,
        onCardPress: handleToDoPress,
        onComplete: handleComplete,
        onDelete: handleDelete
    });

    /*
     * Initializes screen titles, empty-list messages,
     * and form identifiers according to the current
     * navigation context.
     */
    let screenTitle = "You never wanted to be a beast of burden, but here you are...LOL ";
    let formOrganizerId = organizerId;
    let formEventId = event_id ?? "";
    let emptyMessage = "Ready?  Could be alot of work cleaning out the stables!  ";

    if (hasEvent)
    {
        screenTitle = `ToDos for ${event_name}`;
    }

    /*
     * Uses the original record identifiers when
     * modifying an existing ToDo.
     *
     * Required when editing records from the
     * user-specific view across multiple events.
     */
    if (selectedToDo)
    {
        formOrganizerId = selectedToDo.organizer_id;
        formEventId = selectedToDo.event_id;
    }

    // TODO: Populate assigned-user selection options
    // using participants associated with the event.

    // TODO: Implement permissions for creating,
    // modifying, assigning, and deleting ToDo records.

    // TODO: Display the associated event name
    // when viewing ToDos across multiple events.

    return (
        <View style={appStyles.container}>

            <Text style={appStyles.sectionTitle}>
                {screenTitle}
            </Text>

            {showForm && (
                <View>
               <Pressable
                    onPress={handleCancel}
                    style={{
                        alignSelf: "flex-end",
                        padding: 1
                    }}
                    accessibilityLabel="Cancel"
                >
                    <Ionicons
                        name="close"
                        size={24}
                        color="#275640"
                    />
                </Pressable>
                    <ToDoForm
                        organizer_id={formOrganizerId}
                        event_id={formEventId}
                        user_id={user_id ?? ""}
                        todo={selectedToDo}
                        onSubmit={handleSubmit}
                        onDelete={handleDelete}
                    />

 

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
                        onPress={handleAddToDo}
                    >
                        <Text style={appStyles.addButtonText}>
                            + Add ToDo
                        </Text>
                    </Pressable>
                </>
            )}

        </View>
    );
};

export default ToDosScreen;