
import DBWrapper from "../components/lib/DBWrapper";
import User from "../model/dbSchema"

type DBRecord = Record<string, unknown>;

class UserAPI {

    static async getUsers() {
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

            const lastCompare = lastA.localeCompare(lastB);

            if (lastCompare !== 0) {
                return lastCompare;
            }

            return firstA.localeCompare(firstB);
        });

        return users;
    }

    static async getUser(userId: string) {
        const users = await DBWrapper.select(
            "users",
            { user_id: userId }
        );

        return users[0] ?? null;
    }

    static async createUser(values: DBRecord) {
        return await DBWrapper.insert(
            "users",
            values
        );
    }

    static async updateUser(
        userId: string,
        values: DBRecord
    ) {
        return await DBWrapper.update(
            "users",
            values,
            { user_id: userId }
        );
    }

    static async deleteUser(userId: string) {
        return await DBWrapper.delete(
            "users",
            { user_id: userId }
        );
    }

    static async getUserOptions() {
        const users = await DBWrapper.select(
            "users",
            {},
            "nickname",
            true
        );

        return users.map((user) => {
            return {
                value: user.user_id,
                label: user.nickname
            };
        });
    }
}

export default UserAPI;
