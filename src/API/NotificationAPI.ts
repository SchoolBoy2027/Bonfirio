/**
 * File: NotificationAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Generates personalized application notifications
 * using current user information and event records.
 *
 * Features:
 * - Personalized welcome message.
 * - Countdown to the next upcoming event.
 * - Outstanding ToDos due within seven days.
 * - Total unpaid expenses assigned to the user.
 * - Pending invitation RSVP count.
 * - Concurrent database requests.
 * - Local notification delivery.
 *
 * Dependencies:
 * - NotificationWrapper
 * - DateUtils
 * - Existing BonFirio feature APIs
 */

import NotificationWrapper from "../components/lib/NotificationWrapper";
import DateUtils from "../components/lib/DateUtils";

import UsersAPI from "./UsersAPI";
import EventsAPI from "./EventsAPI";
import ToDoAPI from "./ToDoAPI";
import ExpenseAPI from "./ExpenseAPI";
import InvitationAPI from "./InvitationAPI";

export default class NotificationAPI
{
    /**
     * sendWelcomeNotification()
     *
     * Generates and delivers a personalized welcome
     * notification following successful login.
     *
     * Notification failures do not interrupt the
     * current user session.
     *
     * @param user_id Current user identifier.
     * @returns Promise<void>
     */
    public static async sendWelcomeNotification(
        user_id: string
    ): Promise<void>
    {
        try
        {
            NotificationWrapper.initialize();

            const authorized =
                await NotificationWrapper.requestPermissions();

            if (authorized)
            {
                const message =
                    await this.buildWelcomeMessage(user_id);

                await NotificationWrapper.sendLocal(
                    "BonFirio",
                    message
                );
            }
        }
        catch (error)
        {
            console.error("Welcome notification failed:", error);
        }
    }

    /**
     * buildWelcomeMessage()
     *
     * Retrieves current user information and outstanding
     * obligations using existing application APIs.
     *
     * Independent database requests execute concurrently.
     *
     * @param user_id Current user identifier.
     * @returns Personalized welcome message.
     */
    private static async buildWelcomeMessage(
        user_id: string
    ): Promise<string>
    {
        const [
            user,
            events,
            todos,
            expenses,
            invitations
        ] = await Promise.all([
            UsersAPI.getUser(user_id),
            EventsAPI.getUserEvents(user_id),
            ToDoAPI.getUserToDos(user_id),
            ExpenseAPI.getUserExpenses(user_id),
            InvitationAPI.getInvitations("", "", user_id, 1)
        ]);

        const today =
            DateUtils.stringToDate(DateUtils.currentDate());

        const cutoffDate = DateUtils.copyDate(today);

        cutoffDate.setDate(cutoffDate.getDate() + 7);
        cutoffDate.setHours(23, 59, 59, 999);

        const nickname = String(user?.nickname || "Friend");

        let message =
            `Hiya ${nickname}! Welcome to the Bonfire!\n\n`;

        // =============================================
        // NEXT UPCOMING EVENT
        // =============================================

        const upcomingEvents = events.filter((event) =>
        {
            return event.start_date >= today;
        });

        upcomingEvents.sort((a, b) =>
        {
            return a.start_date.getTime() -
                b.start_date.getTime();
        });

        if (upcomingEvents.length > 0)
        {
            const nextEvent = upcomingEvents[0];

            const eventDate = DateUtils.stringToDate(
                DateUtils.dateToString(nextEvent.start_date)
            );

            const daysUntil = Math.round(
                (eventDate.getTime() - today.getTime()) /
                86400000
            );

            if (daysUntil === 0)
            {
                message += `${nextEvent.title} starts today!\n\n`;
            }
            else if (daysUntil === 1)
            {
                message +=
                    `Just 1 day until ${nextEvent.title}!\n\n`;
            }
            else
            {
                message +=
                    `Just ${daysUntil} days until ${nextEvent.title}!\n\n`;
            }
        }
        else
        {
            message += "No upcoming events scheduled.\n\n";
        }

        // =============================================
        // OUTSTANDING TODOS
        // =============================================

        const outstandingToDos = todos.filter((todo) =>
        {
            return !todo.isDone &&
                todo.dueDate !== null &&
                todo.dueDate !== undefined &&
                todo.dueDate <= cutoffDate;
        });

        const todoCount = outstandingToDos.length;

        if (todoCount > 0)
        {
            message +=
                `Outstanding ToDos due within 7 days or overdue: ${todoCount}\n`;
        }

        // =============================================
        // UNPAID ASSIGNED EXPENSES
        // =============================================

        let unpaidTotal = 0;

        expenses.forEach((expense) =>
        {
            if (
                expense.assigned_to_user_id === user_id &&
                !expense.user_id
            )
            {
                unpaidTotal += Number(expense.amount);
            }
        });

        if (unpaidTotal > 0)
        {
            message +=
                `$${unpaidTotal.toFixed(2)} in unpaid assigned expenses.\n`;
        }

        // =============================================
        // PENDING INVITATIONS
        // =============================================

        const pendingCount = invitations.length;

        if (pendingCount === 1)
        {
            message += "1 invitation awaiting your RSVP.\n";
        }
        else if (pendingCount > 1)
        {
            message +=
                `${pendingCount} invitations awaiting your RSVP.\n`;
        }

        // =============================================
        // ALL CAUGHT UP
        // =============================================

        if (
            todoCount === 0 &&
            unpaidTotal === 0 &&
            pendingCount === 0
        )
        {
            message +=
                "You're all caught up! Time to relax.\n";
        }

        message += "\nSee you around the Bonfire!";

        return message;
    }
}