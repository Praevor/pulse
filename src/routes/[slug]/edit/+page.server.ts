import { newServerLimiter, serverPageLimiter } from '#lib/server/rateLimiter.ts';
import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { db } from '#lib/server/db/index.ts';
import { serversTable } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';
import { cryptr, fetchServerInfo } from '#lib/server/getServerInfo.ts';
import { deleteServer } from '#lib/server/deleteServer.ts';

export const load: PageServerLoad = async (event) => {
	const { params, locals } = event;
	if (await serverPageLimiter.isLimited(event)) return error(429, 'Rate limited');
	const [server] = await db
		.select({
			slug: serversTable.slug,
			userId: serversTable.userId,
			discordInvite: serversTable.discordInvite
		})
		.from(serversTable)
		.where(eq(serversTable.slug, params.slug))
		.limit(1);
	if (!server) return error(404, 'Server not found');
	if (server.userId !== locals.user?.id) return error(403, 'You do not own this server');

	return { server };
};

export const actions: Actions = {
	edit: async (event) => {
		const { request, locals, params } = event;
		if (await newServerLimiter.isLimited(event))
			return fail(429, { edit: { error: 'Rate limited' } });
		if (!locals.user) return error(401, 'Not logged in');

		const [server] = await db
			.select()
			.from(serversTable)
			.where(eq(serversTable.slug, params.slug))
			.limit(1);

		if (!server) return error(404, 'Server not found');
		if (server.userId !== locals.user.id) return error(403, 'Not your server');

		const formData = await request.formData();
		const newKey = (await formData.get('key')) as string | null;
		if (!newKey) return fail(400, { edit: { error: 'No key provided' } });

		const serverInfo = await fetchServerInfo(newKey);
		if (!serverInfo.ok) return fail(400, { edit: { error: 'Invalid server key' } });

		const encryptedKey = cryptr.encrypt(newKey);

		await db
			.update(serversTable)
			.set({ key: encryptedKey })
			.where(eq(serversTable.slug, params.slug));

		return { edit: { message: 'Updated!' } };
	},
	delete: async ({ params, locals }) => {
		if (!locals.user) return error(401, 'Not logged in');

		const [server] = await db
			.select()
			.from(serversTable)
			.where(eq(serversTable.slug, params.slug))
			.limit(1);

		if (!server) return error(404, 'Server not found');
		if (server.userId !== locals.user.id) return error(403, 'Not your server');

		const res = await deleteServer(params.slug);
		if (!res.ok) return fail(500, { delete: { error: res.error } });
		return redirect(303, '/me');
	},
	discord: async ({ params, locals, request }) => {
		if (!locals.user) return error(401, 'Not logged in');
		const formData = await request.formData();
		const invite = formData.get('invite') as string | null;

		const [server] = await db
			.select()
			.from(serversTable)
			.where(eq(serversTable.slug, params.slug))
			.limit(1);
		if (!server) return fail(404, { discord: { error: 'Server not found' } });
		if (server.userId !== locals.user.id) return error(403, 'Not your server');

		if (!invite) {
			await db
				.update(serversTable)
				.set({ discordInvite: null })
				.where(eq(serversTable.slug, params.slug));
			return { discord: { message: 'Invite removed' } };
		}

		const inviteRegex =
			/^(?:(?:https?:\/\/)?(?:www\.)?(?:discord\.gg|discord\.com\/invite)\/)?([a-zA-Z0-9]{1,25})\/?$/;
		const match = invite.trim().match(inviteRegex);
		const code = match?.[1];
		if (!code) return fail(400, { discord: { error: 'Invalid invite' } });

		await db
			.update(serversTable)
			.set({ discordInvite: code })
			.where(eq(serversTable.slug, params.slug));

		return { discord: { message: 'Invite set' } };
	}
};
