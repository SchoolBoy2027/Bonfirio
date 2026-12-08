/**
 * File: ToDoList.tsx
 * Project: BonFirio
 * Location: components/ToDo/Output/
 *
 * Description:
 * Generates a collection of ToDo cards based on
 * the current user and optional event identifier.
 *
 * Use Cases:
 * - No event_id:
 *   Displays all ToDos assigned to the current user
 *   across all events.
 *
 * - Event participant:
 *   Displays ToDos assigned to the current user
 *   for the specified event.
 *
 * - Event organizer:
 *   Displays all ToDos associated with the specified
 *   event, including assigned and unassigned tasks.
 *
 * Features:
 * - Supports optional event filtering.
 * - Determines event ownership using organizer_id.
 * - Filters records by assigned user when appropriate.
 * - Sorts records by due date in ascending order.
 * - Displays unscheduled ToDos last.
 * - Generates ToDoItem components for CardDeck.
 * - Delegates record operations through callbacks.
 *
 * Props:
 * - user_id: Current user identifier.
 * - event_id: Optional event identifier.
 * - todos: Collection of ToDo records.
 * - onCardPress: Callback for selecting a ToDo.
 * - onComplete: Callback for changing completion status.
 * - onDelete: Callback for deleting a ToDo.
 */

import React from "react";

import ToDoItem from "./ToDoItem";

import type { ToDoRecord } from "@/model/dbSchema";

/**
 * ToDoListProps
 *
 * Defines the properties and callback functions
 * required to generate a collection of ToDo cards.
 */
interface ToDoListProps {
    user_id: string;
    event_id?: string;
    todos: ToDoRecord[];
    onCardPress?: (todoId: string) => void;
    onComplete?: (todoId: string, isDone: boolean) => void;
    onDelete?: (todoId: string) => void;
}

/**
 * ToDoList
 *
 * Filters and sorts ToDo records according to the
 * current user and optional event identifier.
 *
 * Converts the resulting records into card items
 * compatible with the reusable CardDeck component.
 *
 * @param props ToDo list properties.
 * @returns Collection of ToDo card items.
 */
const ToDoList = ({
    user_id,
    event_id,
    todos,
    onCardPress = () => { },
    onComplete = () => { },
    onDelete = () => { }
}: ToDoListProps) => {
    const hasEvent = Boolean(
        event_id && event_id !== "None"
    );

    /**
     * filterToDo
     *
     * Determines whether a ToDo record should be
     * included in the displayed collection.
     *
     * When an event is specified, the organizer
     * can view all ToDos associated with that event.
     *
     * Participants can view only their assigned
     * ToDos for the specified event.
     *
     * Without an event identifier, the current user
     * can view their assigned ToDos across all events.
     *
     * @param todo ToDo record to evaluate.
     * @returns Boolean indicating record inclusion.
     */
    const filterToDo = (todo: ToDoRecord): boolean => {
        let includeToDo = false;

        if (hasEvent) {
            if (todo.event_id === event_id) {
                if (todo.organizer_id === user_id) {
                    includeToDo = true;
                }
                else if (todo.user_id === user_id) {
                    includeToDo = true;
                }
            }
        }
        else {
            if (todo.user_id === user_id) {
                includeToDo = true;
            }
        }

        return includeToDo;
    };

    /**
     * compareToDos
     *
     * Compares two ToDo records by their due dates
     * in ascending order.
     *
     * Records without a due date are displayed
     * after records with scheduled due dates.
     *
     * @param firstToDo First ToDo record.
     * @param secondToDo Second ToDo record.
     * @returns Numeric sort comparison result.
     */
    const compareToDos = (
        firstToDo: ToDoRecord,
        secondToDo: ToDoRecord
    ): number => {
        let result = 0;

        if (firstToDo.dueDate && secondToDo.dueDate) {
            if (firstToDo.dueDate < secondToDo.dueDate) {
                result = -1;
            }
            else if (firstToDo.dueDate > secondToDo.dueDate) {
                result = 1;
            }
        }
        else if (firstToDo.dueDate) {
            result = -1;
        }
        else if (secondToDo.dueDate) {
            result = 1;
        }

        return result;
    };

    /*
     * Filter records according to the current
     * user and event context.
     */
    const filteredToDos = todos.filter(filterToDo);

    /*
     * Sort the filtered records by due date
     * without modifying the original collection.
     */
    const sortedToDos = [...filteredToDos];

    sortedToDos.sort(compareToDos);

    /*
     * Generate card items and associate each
     * callback with its corresponding ToDo record.
     */
    const cards = sortedToDos.map((todo) => {
        return {
            id: todo.id,
            item: (
                <ToDoItem
                    todo= { todo }
                    onPress={() =>
{
    onCardPress(todo.id);
}}
onComplete = {(isDone) =>
{
    onComplete(todo.id, isDone);
}}
onDelete = {() =>
{
    onDelete(todo.id);
}}
                />
            )
        };
    });

return cards;
};

export default ToDoList;