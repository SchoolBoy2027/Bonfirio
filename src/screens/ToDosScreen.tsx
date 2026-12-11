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
 * - Uses Firebase and StateMachine.
 * - Supports completion and due-date filters.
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
import StateMachine, { AppState } from "@/components/lib/StateMachine";

import ToDoList from "@/components/ToDo/Output/ToDoList";
import ToDoForm from "@/components/ToDo/Manage/ToDoForm";

import ToDoAPI from "../API/ToDoAPI";
import EventsAPI from "../API/EventsAPI";
import UsersAPI from "../API/UsersAPI";

import appStyles from "@/constants/appStyles";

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
    const { event_id, event_name, user_id, isOrganizer } = route.params;

    const appState = StateMachine.getState(user_id, event_id, isOrganizer);
    const hasEvent = appState !== AppState.Mine;

    const [completionFilter, setCompletionFilter] =
        useState<"Incomplete" | "Completed" | "All">("Incomplete");

    const [dateFilter, setDateFilter] =
        useState<"Today" | "Next 7 Days" | "Next 30 Days" | "All">("Next 7 Days");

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
    }, [event_id, user_id, appState]);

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
     * @returns Promise<void>
     */
    const loadToDos = async (): Promise<void> =>
    {
        let todoData: ToDoRecord[] = [];
        let userData: UserRecord[] = [];
        let event: EventRecord | null = null;

        try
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
            isDone: selectedToDo?.isDone ?? false
        };

        try
        {
            if (selectedToDo)
            {
                if (!canModifyToDo(selectedToDo))
                {
                    throw new Error("Only the organizer may modify this ToDo in Mine.");
                }

                await ToDoAPI.updateToDo(
                    selectedToDo.organizer_id,
                    selectedToDo.event_id,
                    selectedToDo.id,
                    todoValues
                );

                await loadToDos();
            }
            else if (hasEvent && event_id && organizerId)
            {
                const newToDoValues =
                {
                    organizer_id: organizerId,
                    event_id: event_id,
                    ...todoValues
                };

                await ToDoAPI.createToDo(
                    newToDoValues
                );

                await loadToDos();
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
            if (todo && canModifyToDo(todo))
            {
                await ToDoAPI.deleteToDo(
                    todo.organizer_id,
                    todo.event_id,
                    todo.id
                );

                await loadToDos();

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
     * Determines whether a record may be modified in the current state.
     */
    const canModifyToDo = (todo: ToDoRecord): boolean =>
    {
        return hasEvent || Boolean(user_id && todo.organizer_id === user_id);
    };

    let canEdit = hasEvent;

    if (selectedToDo)
    {
        canEdit = canModifyToDo(selectedToDo);
    }

    /** Cycles the completion filter. */
    const handleToggleFilter = (): void =>
    {
        switch (completionFilter)
        {
            case "Incomplete": setCompletionFilter("Completed"); break;
            case "Completed": setCompletionFilter("All"); break;
            case "All": setCompletionFilter("Incomplete"); break;
        }
    };

    /** Cycles the independent due-date filter. */
    const handleToggleDateFilter = (): void =>
    {
        switch (dateFilter)
        {
            case "Today": setDateFilter("Next 7 Days"); break;
            case "Next 7 Days": setDateFilter("Next 30 Days"); break;
            case "Next 30 Days": setDateFilter("All"); break;
            case "All": setDateFilter("Today"); break;
        }
    };

    const today = DateUtils.stringToDate(DateUtils.currentDate());
    const endDate = DateUtils.copyDate(today);

    if (dateFilter === "Next 7 Days")
    {
        endDate.setDate(endDate.getDate() + 7);
    }
    else if (dateFilter === "Next 30 Days")
    {
        endDate.setDate(endDate.getDate() + 30);
    }

    endDate.setHours(23, 59, 59, 999);

    const filteredToDos = todos.filter((todo) =>
    {
        let include = true;

        if (completionFilter === "Incomplete" && todo.isDone)
        {
            include = false;
        }
        else if (completionFilter === "Completed" && !todo.isDone)
        {
            include = false;
        }

        if (dateFilter !== "All")
        {
            if (!todo.dueDate || todo.dueDate > endDate)
            {
                include = false;
            }
            else if (todo.isDone && todo.dueDate < today)
            {
                include = false;
            }
        }

        return include;
    });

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
        todos: filteredToDos,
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

    // TODO: Hide per-record delete controls in ToDoList when modification is not permitted.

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
                        canEdit={canEdit}
                        onSubmit={handleSubmit}
                        onDelete={handleDelete}
                    />

 

                </View>
            )}

            {!showForm && (
                <>
                    <View style={appStyles.CardRow}>
                        <Pressable style={appStyles.toggleButton} onPress={handleToggleFilter}>
                            <Text style={appStyles.toggleText}>{completionFilter}</Text>
                        </Pressable>

                        <Pressable style={appStyles.toggleButton} onPress={handleToggleDateFilter}>
                            <Text style={appStyles.toggleText}>{dateFilter}</Text>
                        </Pressable>
                    </View>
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

                    {hasEvent && (
                        <Pressable
                            style={appStyles.createButton}
                            onPress={handleAddToDo}
                        >
                            <Text style={appStyles.createButtonText}>
                                Add ToDo
                            </Text>
                        </Pressable>
                    )}
                </>
            )}

        </View>
    );
};

export default ToDosScreen;