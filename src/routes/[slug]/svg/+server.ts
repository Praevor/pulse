import { getServerInfo } from '#lib/server/getServerInfo.ts';
import { serverPageLimiter } from '#lib/server/rateLimiter.ts';
import { error, type RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async (event) => {
	const { params } = event;
	if (await serverPageLimiter.isLimited(event)) {
		return error(429, 'Rate limited');
	}

	const server = await getServerInfo(params.slug!);
	if (!server.ok) return error(server.error === 'Server not found' ? 404 : 500, server.error);
	const serverData = server.data.server;
	const svg = makeSvg(
		escape(serverData.name),
		Number(serverData.playerCount),
		Number(serverData.maxPlayers),
		escape(serverData.joinCode)
	);

	return new Response(svg, {
		headers: {
			'Content-Type': 'image/svg+xml'
		}
	});
};

function makeSvg(server: string, players: number, maxPlayers: number, joinCode: string) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="384" height="206" viewBox="0 0 384 206" font-family="'Noto Sans', sans-serif" fill="#d1d5db">
    <rect x="0.5" y="0.5" width="383" height="205" rx="12" fill="#101828" stroke="#6a7282"/>
    <text x="16" y="43" font-size="24" font-weight="bold">${server}</text>
    <rect x="285" y="19" width="82" height="28" rx="14" fill="#6a7282"/>
    <circle cx="296" cy="34" r="8" fill="${players === 0 ? '#d1d5db' : '#05df72'}"/>
    <text x="309" y="39" font-size="16">${players === 0 ? 'Offline' : 'Online'}</text>
    <text x="192" y="98" text-anchor="middle" font-size="16"><tspan font-size="36" font-weight="bold">${players}</tspan>/${maxPlayers} players</text>
    <rect x="16" y="122" width="350" height="68" rx="12" fill="#4a5565"/>
    <text x="24" y="148" font-size="16">Join code</text>
    <text x="24" y="175" font-size="20" font-weight="bold">${joinCode}</text>
  </svg>
`;
}

function escape(text: string) {
	return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
