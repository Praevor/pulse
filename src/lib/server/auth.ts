import { ORIGIN, BETTER_AUTH_SECRET } from '$app/env/private';
import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '#lib/server/db/index.ts';
import { DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET } from "$app/env/private";

export const auth = betterAuth({
	baseURL: ORIGIN,
	secret: BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'pg' }),
	socialProviders: {
		discord: {
			clientId: DISCORD_CLIENT_ID,
			clientSecret: DISCORD_CLIENT_SECRET,
			disableDefaultScope: true,
			scope: ["identify"],
			mapProfileToUser: (profile) => ({
				email: `${profile.id}@discord.placeholder.invalid`
			})
		}
	},
	user: {
		deleteUser: {
			enabled: true
		}
	},
	plugins: [
		sveltekitCookies(getRequestEvent)
	]
});
