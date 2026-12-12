import type { Result } from "#lib/types/Result.js";
import { randomInt } from "crypto";
import { cryptr, fetchServerInfo } from "./getServerInfo";
import { db } from "./db";
import { serversTable } from "./db/schema";

export async function createServer(key: string, userId: string): Promise<Result<string>> {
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