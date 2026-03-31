import { relations } from "drizzle-orm/relations";
import { calendar, event, page } from "./schema";

export const calendarRelations = relations(calendar, ({ one, many }) => ({
	page: one(page, {
		fields: [calendar.pageId],
		references: [page.id],
	}),
	events: many(event),
}));

export const pageRelations = relations(page, ({ many }) => ({
	calendars: many(calendar),
}));

export const eventRelations = relations(event, ({ one }) => ({
	calendar: one(calendar, {
		fields: [event.calendarId],
		references: [calendar.id],
	}),
}));
