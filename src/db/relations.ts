import { relations } from "drizzle-orm";
import {
	calendarTable,
	eventTable,
	stripeTable,
	usersTable,
} from "@/db/schema";

export const userRelations = relations(usersTable, () => ({}));
export const stripeRelations = relations(stripeTable, () => ({}));

export const calendarRelations = relations(calendarTable, ({ many }) => ({
	events: many(eventTable),
}));

export const eventRelations = relations(eventTable, ({ one }) => ({
	calendar: one(calendarTable, {
		fields: [eventTable.calendarId],
		references: [calendarTable.id],
	}),
}));
