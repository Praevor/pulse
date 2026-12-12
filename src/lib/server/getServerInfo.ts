import type { Result } from "#lib/types/Result.js";
import { callERLCapi } from "./ERLCapi";

interface ServerInfo {
    playerCount: string;
    maxPlayers: string;
    joinCode: string;
    name: string;
}

const cache = new Map<string, {updateAt: Date, info: ServerInfo}>();

export async function getServerInfo(slug: string): Promise<Result<ServerInfo>> {
    const serverCache = cache.get(slug);
    if (!serverCache) {
        const serverInfo = await fetchServerInfo(slug);
        if (!serverInfo.ok) return serverInfo;
        cache.set(slug, {updateAt: new Date(Date.now() + 10_000), info: serverInfo.data});
        return {ok: true, data: serverInfo.data};
    }
    const now = new Date();
    if (serverCache.updateAt.getTime() <= now.getTime()) {
        const serverInfo = await fetchServerInfo(slug);
        if (!serverInfo.ok) return serverInfo;
        cache.set(slug, {updateAt: new Date(Date.now() + 10_000), info: serverInfo.data});
        return {ok: true, data: serverInfo.data};
    }

    return {ok: true, data: serverCache.info};
}

async function fetchServerInfo(key: string): Promise<Result<ServerInfo>> {
    const res = await callERLCapi(key, "/v2/server", "GET");
    if (!res.ok) {
        return res;
    }

    const body = res.data as {Name?: string, CurrentPlayers?: string, MaxPlayers?: string, JoinKey?: string};

    if (!body.Name || !body.MaxPlayers || !body.JoinKey || !body.CurrentPlayers) return {ok: false, error: "API responded but missing parameters"};

    return {ok: true, data: {
        name: body.Name,
        maxPlayers: body.MaxPlayers,
        joinCode: body.JoinKey,
        playerCount: body.CurrentPlayers
    }}
}