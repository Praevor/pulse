import { getServerInfo } from '#lib/server/getServerInfo.ts';
import { serverPageLimiter } from '#lib/server/rateLimiter.ts';
import { type RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async (event) => {
	const { params } = event;
	if (await serverPageLimiter.isLimited(event))
		return new Response(JSON.stringify({ error: 'Rate limited' }), {
			status: 429,
			headers: { 'Content-Type': 'application/json' }
		});
	if (!params.slug)
		return new Response(JSON.stringify({ error: 'Missing slug' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' }
		});
	const server = await getServerInfo(params.slug);
	if (!server.ok)
		return new Response(JSON.stringify({ error: server.error }), {
			status: server.error === 'Server not found' ? 404 : 500,
			headers: { 'Content-Type': 'application/json' }
		});
	return new Response(JSON.stringify(server.data.server), {
		headers: { 'Content-Type': 'application/json' }
	});
};
