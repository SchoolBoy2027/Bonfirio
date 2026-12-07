/**
 * File: UsersAPI.ts
 * Project: BonFirio
 *
 * Description:
 * Provides CRUD operations for the users collection
 * through DBWrapper.
 *
 * Provides user retrieval, alphabetical sorting, and
 * selection options for use within application forms.
 *
 * Functions:
 *   getUsers()       - Retrieves all users sorted by last name
 *                      and first name.
 *   getUser()        - Retrieves a single user by user_id.
 *   createUser()     - Creates a new user record.
 *   updateUser()     - Updates an existing user record.
 *   deleteUser()     - Deletes an existing user record.
 *   getUserOptions() - Retrieves user selection options,
 *                      sorted by nickname.
 *
 * Database Collections:
 *   users
 *
 * Dependencies:
 *   DBWrapFirebase.ts (imported as DBWrapper)
 *
 * All database operations are performed through DBWrapper.
 */

import DBWrapper from "../components/lib/DBWrapFirebase";

type DBRecord = Record<string, unknown>;

class UsersAPI {
    /**
     * Retrieve all users sorted alphabetically by
     * last name and first name.
     *
     * @returns Array of user records.
     */
    public static async getUsers(): Promise<DBRecord[]> {
        const users = await DBWrapper.select(
            "users",
            {},
            "last_name",
            true
        );

        users.sort((a, b) => {
            const lastA = String(a.last_name ?? "");
            const lastB = String(b.last_name ?? "");
            const firstA = String(a.first_name ?? "");
            const firstB = String(b.first_name ?? "");

            let comparison = lastA.localeCompare(lastB);

            if (comparison === 0) {
                comparison = firstA.localeCompare(firstB);
            }

            return comparison;
        });

        return users;
    }

    /**
     * Retrieve a single user by user_id.
     *
     * @param userId Unique user identifier.
     * @returns User record or null if not found.
     */
    public static async getUser(
        userId: string
    ): Promise<DBRecord | null> {
        const users = await DBWrapper.select(
            "users",
            {
                user_id: userId
            }
        );

        return users[0] ?? null;
    }

  /**
     * Creates a new user with an automatically generated
     * user identifier.
     *
     * @param values User record values.
     * @returns Created user record.
     */
    public static async createUser(
        values: DBRecord
    ): Promise<DBRecord[]>
    {
        const userId = await this.generateUserId(
            String(values.first_name),
            String(values.last_name)
        );

        const user =
        {
            ...values,
            user_id: userId
        };

        return await DBWrapper.insert(
            "users",
            user,
            userId
        );
    }
    /**
     * Update an existing user record.
     *
     * @param userId Unique user identifier.
     * @param values Fields and replacement values.
     * @returns Array of updated user records.
     */
    public static async updateUser(
        userId: string,
        values: DBRecord
    ): Promise<DBRecord[]> {
        return await DBWrapper.update(
            "users",
            values,
            {
                user_id: userId
            }
        );
    }

    /**
     * Delete an existing user record.
     *
     * @param userId Unique user identifier.
     * @returns Array of deleted user records.
     */
    public static async deleteUser(
        userId: string
    ): Promise<DBRecord[]> {
        return await DBWrapper.delete(
            "users",
            {
                user_id: userId
            }
        );
    }

    /**
     * Retrieve user selection options sorted by nickname.
     *
     * The user_id is used as the option value and the
     * nickname is used as the displayed label.
     *
     * @returns Array of user selection options.
     */
    public static async getUserOptions() {
        const users = await DBWrapper.select(
            "users",
            {},
            "nickname",
            true
        );

        const options = users.map((user) => {
            return {
                value: user.user_id,
                label: user.nickname
            };
        });

        return options;
    }

/**
 * Generates a unique user identifier based on the
 * user's first name, last name, and a six-digit
 * sequential number.
 *
 * @param firstName User's first name.
 * @param lastName User's last name.
 * @returns Generated user identifier.
 */
private static async generateUserId(
    firstName: string,
    lastName: string
): Promise<string>
{
    const first = firstName.toLowerCase();
    const last = lastName.toLowerCase();
    const prefix = `${first}_${last}`;

    const users = await DBWrapper.select(
        "users",
        {
            first_name: firstName,
            last_name: lastName
        }
    );

    let sequence = users.length + 1;
    let userId = prefix + String(sequence).padStart(4, "0");

    const existingUsers = await DBWrapper.select("users");

    while (existingUsers.some((user) =>
    {
        return user.user_id === userId;
    }))
    {
        sequence++;
        userId = prefix + String(sequence).padStart(6, "0");
    }

    return userId;
}

}

export default UsersAPI;