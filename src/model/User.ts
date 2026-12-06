/**
 * BonFirio model: User
 * PostgreSQL table: users
 *
 * SQL reference (run in Supabase SQL Editor, 
              not in React Native):
 *
 * CREATE TABLE users (
 *   user_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 *   auth_id UUID UNIQUE REFERENCES auth.users(id),
 *   first_name VARCHAR(100),
 *   last_name VARCHAR(100),
 *   nickname VARCHAR(100),
 *   email VARCHAR(255) UNIQUE
);
 * );
 *
 * Note: Database constraints, 
              authentication, 
              and RLS must be enforced server-side.
 */
export const UserModel = {
  user_id: {
    type: "text",
    label: "User ID",
    required: false,
    editable: false,
    rule: "uuid"
  },
  first_name: {
    type: "text",
    label: "First Name",
    required: true,
    editable: true,
    maxLength: 100
  },
  last_name: {
    type: "text",
    label: "Last Name",
    required: true,
    editable: true,
    maxLength: 100
  },
  email: {
    type: "email",
    label: "Email",
    required: true,
    editable: true,
    maxLength: 255,
    rule: "email"
  },
};

export type UserFormValues = Partial<Record<keyof typeof UserModel,
  string | number | boolean | null>>;
