import { pgTable, serial, varchar, timestamp, boolean, unique, text, foreignKey, integer, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const pageType = pgEnum("page_type", ['OAB_1_FASE', 'OAB_2_FASE', 'HOME', 'POS', 'CONCURSOS', 'ADV_DO_FUTURO', 'LIVRARIA', 'COURSE', 'BLACK', 'EVENT'])
export const userRole = pgEnum("user_role", ['ADMIN', 'USER', 'TI', 'MKT', 'PDG'])


export const page = pgTable("page", {
	id: serial().primaryKey().notNull(),
	type: pageType().notNull(),
	url: varchar().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).notNull(),
	bannerId: varchar("banner_id"),
	disabled: boolean().default(false),
});

export const user = pgTable("user", {
	id: serial().primaryKey().notNull(),
	email: text().notNull(),
	userRole: userRole("user_role").default('USER'),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).notNull(),
	customerId: varchar("customer_id").notNull(),
}, (table) => [
	unique("user_email_unique").on(table.email),
	unique("user_customer_id_unique").on(table.customerId),
]);

export const calendar = pgTable("calendar", {
	id: serial().primaryKey().notNull(),
	eventCalendarName: varchar("event_calendar_name").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).notNull(),
	disabled: boolean().default(false),
	pageId: integer("page_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.pageId],
			foreignColumns: [page.id],
			name: "calendar_page_id_page_id_fk"
		}).onDelete("cascade"),
	unique("calendar_event_calendar_name_unique").on(table.eventCalendarName),
	unique("calendar_page_id_unique").on(table.pageId),
]);

export const event = pgTable("event", {
	id: serial().primaryKey().notNull(),
	calendarId: integer("calendar_id").notNull(),
	content: varchar().notNull(),
	days: varchar().notNull(),
	month: varchar().notNull(),
	important: boolean().default(false),
	redirectUrl: varchar("redirect_url"),
	redirectContent: varchar("redirect_content"),
	createdBy: varchar("created_by").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).notNull(),
	expired: boolean().default(false),
}, (table) => [
	foreignKey({
			columns: [table.calendarId],
			foreignColumns: [calendar.id],
			name: "event_calendar_id_calendar_id_fk"
		}).onDelete("cascade"),
]);

export const stripe = pgTable("stripe", {
	id: serial().primaryKey().notNull(),
	url: varchar().notNull(),
	imageUrl: varchar("image_url").notNull(),
	campaignName: varchar("campaign_name").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).notNull(),
	disable: boolean().default(false),
});
