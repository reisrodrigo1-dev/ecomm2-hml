import {
	boolean,
	integer,
	pgEnum,
	pgTable,
	serial,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
	"ADMIN",
	"USER",
	"TI",
	"MKT",
	"PDG",
]);

export const pageTypeEnum = pgEnum("page_type", [
	"OAB_1_FASE",
	"OAB_2_FASE",
	"HOME",
	"POS",
	"CONCURSOS",
	"ADV_DO_FUTURO",
	"LIVRARIA",
	"COURSE",
	"BLACK",
	"EVENT",
]);

export const PageTypeEnum = {
	OAB_1_FASE: 1,
	OAB_2_FASE: 2,
	HOME: 3,
	POS: 4,
	CONCURSOS: 5,
	ADV_DO_FUTURO: 6,
	LIVRARIA: 7,
	COURSE: 8,
	BLACK: 9,
	EVENT: 10,
} as const;

export const usersTable = pgTable("user", {
	id: serial("id").primaryKey(),
	customerId: varchar("customer_id").notNull().unique(),
	email: text("email").notNull().unique(),
	role: userRoleEnum("user_role").default("USER"),
	createdAt: timestamp("created_at").notNull().defaultNow(),
	updatedAt: timestamp("updated_at")
		.notNull()
		.$onUpdate(() => new Date()),
});

export const eventTable = pgTable("event", {
	id: serial("id").primaryKey(),
	calendarId: integer("calendar_id")
		.notNull()
		.references(() => calendarTable.id, { onDelete: "cascade" }),
	content: varchar("content").notNull(),
	days: varchar("days").notNull(),
	order: integer("order").notNull().default(0),
	month: varchar("month").notNull(),
	important: boolean().default(false),
	expired: boolean().default(false),
	redirectUrl: varchar("redirect_url"),
	redirectContent: varchar("redirect_content"),
	createdBy: varchar("created_by").notNull(),
	createdAt: timestamp("created_at").notNull().defaultNow(),
	updatedAt: timestamp("updated_at")
		.notNull()
		.$onUpdate(() => new Date()),
});

export const calendarTable = pgTable("calendar", {
	id: serial("id").primaryKey(),
	pageId: integer("page_id")
		.notNull()
		.references(() => pageTable.id, { onDelete: "cascade" }),
	name: varchar("calendar_name").notNull().unique(),
	createdAt: timestamp("created_at").notNull().defaultNow(),
	updatedAt: timestamp("updated_at")
		.notNull()
		.$onUpdate(() => new Date()),
	disabled: boolean().default(false),
});

export const pageTable = pgTable("page", {
	id: serial("id").primaryKey(),
	type: pageTypeEnum("type").notNull(),
	url: varchar("url").notNull(),
	createdAt: timestamp("created_at").notNull().defaultNow(),
	updatedAt: timestamp("updated_at")
		.notNull()
		.$onUpdate(() => new Date()),
	bannerId: varchar("banner_id"),
	disabled: boolean().default(false),
});

export const stripeTable = pgTable("stripe", {
	id: serial("id").primaryKey(),
	url: varchar("url").notNull(),
	imageUrl: varchar("image_url").notNull(),
	campaignName: varchar("campaign_name").notNull(),
	createdAt: timestamp("created_at").notNull().defaultNow(),
	updatedAt: timestamp("updated_at")
		.notNull()
		.$onUpdate(() => new Date()),
	disable: boolean("disable").default(false),
});

export type InsertUser = typeof usersTable.$inferInsert;
export type SelectUser = typeof usersTable.$inferSelect;

export type InsertCalendar = typeof calendarTable.$inferInsert;
export type SelectCalendar = typeof calendarTable.$inferSelect;

export type InsertEvent = typeof eventTable.$inferInsert;
export type SelectEvent = typeof eventTable.$inferSelect;

export type InsertPage = typeof pageTable.$inferInsert;
export type SelectPage = typeof pageTable.$inferSelect;

export type InsertStripe = typeof stripeTable.$inferInsert;
export type SelectStripe = typeof stripeTable.$inferSelect;
