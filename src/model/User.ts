/**
 * File: User.ts
 * Project: BonFirio
 *
 * Description:
 * Defines the model and form metadata for registered
 * BonFirio users.
 *
 * Users may organize events, participate in events,
 * manage expenses, and be assigned chores and ToDo items.
 *
 * Database Collection:
 *   users
 *
 * Record Identification:
 *   user_id - Unique application user identifier.
 *   auth_id - Firebase Authentication user identifier.
 *
 * Validation Requirements:
 *   First name and last name are required.
 *   Email must be a valid email address.
 *   Email addresses must be unique.
 *   Phone number is optional.
 *
 * Authentication and database access permissions must
 * be enforced through Firebase Authentication and
 * database security rules.
 */

export const UserModel =
{
    user_id:
    {
        type: "text",
        label: "User ID",
        required: false,
        editable: false,
        hidden:true
    },

    auth_id:
    {
        type: "text",
        label: "Authentication ID",
        required: false,
        editable: false,
        hidden:true

    },

    first_name:
    {
        type: "text",
        label: "First Name",
        required: true,
        editable: true,
        maxLength: 100
    },

    last_name:
    {
        type: "text",
        label: "Last Name",
        required: true,
        editable: true,
        maxLength: 100
    },

    nickname:
    {
        type: "text",
        label: "Nickname",
        required: true,
        editable: true,
        maxLength: 100
    },

    email:
    {
        type: "email",
        label: "Email",
        required: true,
        editable: true,
        maxLength: 255,
        rule: "email"
    },

    phone:
    {
        type: "text",
        label: "Phone Number",
        required: false,
        editable: true,
        maxLength: 25
    }
};

export type UserFormValues = Partial<
    Record<
        keyof typeof UserModel,
        string | number | boolean | null
    >
>;