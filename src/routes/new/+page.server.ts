import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { createServer } from '#lib/server/createServer.ts';
import { newServerLimiter } from '#lib/server/rateLimiter.ts';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) return error(401, 'Not logged in');
};

export const actions: Actions = {
	new: async (event) => {
		const { request, locals } = event;
		if (await newServerLimiter.isLimited(event)) return error(429, 'Rate limited');

		if (!locals.user) return error(401, 'Not logged in');

		const formData = await request.formData();

		const key = formData.get('key') as string | undefined;
		if (!key) return fail(400, { error: 'Missing key' });

		const res = await createServer(key, locals.user.id);
		if (!res.ok) return fail(500, { error: res.error });

		return redirect(303, `/${res.data}`);
	}
};
