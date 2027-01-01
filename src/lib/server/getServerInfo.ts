import type { Result } from '#lib/types/Result.js';
import { eq } from 'drizzle-orm';
import { db } from './db';
import { serversTable } from './db/schema';
import { callERLCapi } from './ERLCapi';
import Cryptr from 'cryptr';
import { SECRET } from '$app/env/private';

interface ServerInfo {
	playerCount: string;
	maxPlayers: string;
	joinCode: string;
	name: string;
}

const cache = new Map<string, { updateAt: Date; info: ServerInfo }>();
export const cryptr = new Cryptr(SECRET);

export async function getServerInfo(
	slug: string
): Promise<Result<{ server: ServerInfo; owner: string; discordInvite: string | null }>> {
	const [server] = await db.select().from(serversTable).where(eq(serversTable.slug, slug)).limit(1);

	if (!server) return { ok: false, error: 'Server not found' };

	const key = cryptr.decrypt(server.key);

	const serverCache = cache.get(slug);
	if (!serverCache) {
		const serverInfo = await fetchServerInfo(key);
		if (!serverInfo.ok) return serverInfo;
		cache.set(slug, { updateAt: new Date(Date.now() + 10_000), info: serverInfo.data });
		return {
			ok: true,
			data: { server: serverInfo.data, owner: server.userId, discordInvite: server.discordInvite }
		};
	}
	const now = new Date();
	if (serverCache.updateAt.getTime() <= now.getTime()) {
		const serverInfo = await fetchServerInfo(key);
		if (!serverInfo.ok) return serverInfo;
		cache.set(slug, { updateAt: new Date(Date.now() + 10_000), info: serverInfo.data });
		return {
			ok: true,
			data: { server: serverInfo.data, owner: server.userId, discordInvite: server.discordInvite }
		};
	}

	return {
		ok: true,
		data: { server: serverCache.info, owner: server.userId, discordInvite: server.discordInvite }
	};
}

export async function fetchServerInfo(key: string): Promise<Result<ServerInfo>> {
	const res = await callERLCapi(key, '/v2/server', 'GET');
	if (!res.ok) {
		return res;
	}

	const body = res.data as {
		Name?: string;
		CurrentPlayers?: number;
		MaxPlayers?: number;
		JoinKey?: string;
	};

	if (
		!body.Name ||
		!body.JoinKey ||
		body.MaxPlayers === undefined ||
		body.CurrentPlayers === undefined
	)
		return { ok: false, error: 'API responded but missing parameters' };

	return {
		ok: true,
		data: {
			name: body.Name,
			maxPlayers: String(body.MaxPlayers),
			joinCode: body.JoinKey,
			playerCount: String(body.CurrentPlayers)
		}
	};
}
