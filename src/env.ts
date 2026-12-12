import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: { description: 'The database connection string.' },
	API_KEY: {description: "The ERLC api key"},
	SECRET: {description: "Secret for encrypting API keys"}
});
