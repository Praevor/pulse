import type { Result } from "#lib/types/Result.js";
import { randomInt } from "crypto";
import { cryptr, fetchServerInfo } from "./getServerInfo";
import { db } from "./db";
import { serversTable } from "./db/schema";
import { eq } from "drizzle-orm";

export async function createServer(key: string, userId: string): Promise<Result<string>> {
    const userServers = await db
        .select()
        .from(serversTable)
        .where(eq(serversTable.userId, userId));

    if (userServers.length <= 10) return {ok: false, error: "Reached server limt of 10"};

    const res = await fetchServerInfo(key);
    if (!res.ok && res.error !== "Server offline") return {ok: false, error: "Invalid server key"};


    const ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";
    const slug = Array.from({ length: 5 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

    const encryptedKey = cryptr.encrypt(key);

    await db
        .insert(serversTable)
        .values({slug: slug, key: encryptedKey, userId});

    return {ok: true, data: slug};
}