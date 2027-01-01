import { getServerInfo } from '#lib/server/getServerInfo.ts';
import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { deleteServer } from '#lib/server/deleteServer.ts';
import { serverPageLimiter } from '#lib/server/rateLimiter.ts';

export const load: PageServerLoad = async (event) => {
	const { params, locals } = event;
	if (await serverPageLimiter.isLimited(event)) return error(429, 'Rate limited');

	const serverInfo = await getServerInfo(params.slug);
	if (!serverInfo.ok) {
		if (serverInfo.error === 'Server not found') return error(404, serverInfo.error);
		return error(500, serverInfo.error);
	}
	const isOwned = locals.user?.id === serverInfo.data.owner;
	return { info: serverInfo.data.server, isOwned, discordInvite: serverInfo.data.discordInvite };
};

export const actions: Actions = {
	delete: async ({ locals, params }) => {
		if (!locals.user) return fail(401, { error: 'Not logged in' });

		const serverInfo = await getServerInfo(params.slug);
		if (!serverInfo.ok) return fail(500, { error: serverInfo.error });
		if (serverInfo.data.owner !== locals.user.id)
			return fail(403, { error: 'You do not own this server' });

		const res = await deleteServer(params.slug);
		if (!res.ok) return fail(500, { error: res.error });

		redirect(303, '/');
	}
};
