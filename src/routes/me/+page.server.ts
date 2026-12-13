import { error, fail, redirect } from "@sveltejs/kit";
import type {Actions, PageServerLoad} from "./$types"
import { db } from "#lib/server/db/index.ts";
import { serversTable } from "#lib/server/db/schema.ts";
import { eq } from "drizzle-orm";
import { auth } from "#lib/server/auth.ts";

export const load: PageServerLoad = async ({locals}) => {
    if (!locals.user) return error(401, "Not logged in");

    const servers = await db
        .select()
        .from(serversTable)
        .where(eq(serversTable.userId, locals.user.id));

    return { user: locals.user, servers };
}

export const actions: Actions = {
    delete: async ({request, locals}) => {
        if (!locals.user) return error(401, "Not logged in");

        try {
            await auth.api.deleteUser({
                body: {},
                headers: request.headers
            });
        } catch (e) {
            fail(500, {error: String(e)});
        }

        await db
            .delete(serversTable)
            .where(eq(serversTable.userId, locals.user.id));

        redirect(303, "/")
    }
}