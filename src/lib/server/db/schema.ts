import { pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core';

export const serversTable = pgTable('servers', {
	slug: varchar({ length: 255 }).primaryKey().notNull().unique(), // custom slug for server
	key: text('key').notNull(), // encrypted server key
	userId: text('uid').notNull(),
	createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
	discordInvite: varchar({ length: 50 })
});

export * from './auth.schema';
