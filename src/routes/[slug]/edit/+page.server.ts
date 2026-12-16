import { serverPageLimiter } from '#lib/server/rateLimiter.ts';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { db } from '#lib/server/db/index.ts';
import { serversTable } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';

export const load: PageServerLoad = async (event) => {
	const { params, locals } = event;
	if (await serverPageLimiter.isLimited(event)) return error(429, 'Rate limited');
	const [server] = await db
		.select({ slug: serversTable.slug, userId: serversTable.userId })
		.from(serversTable)
		.where(eq(serversTable.slug, params.slug))
		.limit(1);
	if (!server) return error(404, 'Server not found');
	if (server.userId !== locals.user?.id) return error(403, 'You do not own this server');

	return { server };
};
