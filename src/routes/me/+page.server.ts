import { error } from "@sveltejs/kit";
import type {PageServerLoad} from "./$types"
import { db } from "#lib/server/db/index.ts";
import { serversTable } from "#lib/server/db/schema.ts";
import { eq } from "drizzle-orm";

export const load: PageServerLoad = async ({locals}) => {
    if (!locals.user) return error(401, "Not logged in");

    const servers = await db
        .select()
        .from(serversTable)
        .where(eq(serversTable.userId, locals.user.id));

    return { user: locals.user, servers };
}
