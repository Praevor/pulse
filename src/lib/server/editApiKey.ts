import type { Result } from '#lib/types/Result.js';
import { eq } from 'drizzle-orm';
import { db } from './db';
import { serversTable } from './db/schema';
import { cryptr, fetchServerInfo } from './getServerInfo';

export async function editApiKey(slug: string, key: string): Promise<Result<undefined>> {
	const [server] = await db.select().from(serversTable).where(eq(serversTable.slug, slug)).limit(1);
	if (!server) return { ok: false, error: 'Server not found' };
	const res = await fetchServerInfo(key);
	if (!res.ok) return { ok: false, error: 'Invalid key' };
	const encryptedKey = cryptr.encrypt(key);
	await db.update(serversTable).set({ key: encryptedKey }).where(eq(serversTable.slug, slug));
	return { ok: true, data: undefined };
}
