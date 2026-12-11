import type { Result } from "#lib/types/Result.js";

interface ServerInfo {
    playerCount: string;
    maxPlayers: string;
    joinCode: string;
    name: string;
}

const cache = new Map<string, {updateAt: Date, info: ServerInfo}>();

export async function getServerInfo(slug: string) {
    const serverCache = cache.get(slug);
    if (!serverCache) {
        const serverInfo = await fetchServerInfo(slug);
        cache.set(slug, {updateAt: new Date(Date.now() + 10_000), info: serverInfo});
        return serverInfo;
    }
    const now = new Date();
    if (serverCache.updateAt.getTime() <= now.getTime()) {
        const serverInfo = await fetchServerInfo(slug);
        cache.set(slug, {updateAt: new Date(Date.now() + 10_000), info: serverInfo});
        return serverInfo;
    }

    return serverCache.info;
}

async function fetchServerInfo(slug: string): Promise<Result<ServerInfo>> {
    return {ok: true, data: {
        playerCount: "10",
        maxPlayers: "60",
        joinCode: slug,
        name: "Placeholder"
    }}
}