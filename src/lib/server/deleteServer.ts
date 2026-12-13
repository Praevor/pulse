import type { Result } from "#lib/types/Result.js";
import { eq } from "drizzle-orm";
import { db } from "./db";
import { serversTable } from "./db/schema";

export async function deleteServer(slug: string): Promise<Result<undefined>> {
    const [server] = await db
        .select()
        .from(serversTable)
        .where(eq(serversTable.slug, slug))
        .limit(1);

    if (!server) return {ok: false, error: "Server not found"};

    await db
        .delete(serversTable)
        .where(eq(serversTable.slug, slug));
    
    return {ok: true, data: undefined};
}