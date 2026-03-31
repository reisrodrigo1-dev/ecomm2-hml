"use server";

import { and, asc, eq, notInArray } from "drizzle-orm";
import { calendarTable, db, eventTable } from "@/db";
import type { CalendarSchemaType } from "@/lib/validation/calendar-form-validation";

const saveCalendar = async ({
	data,
	pageId,
}: {
	data: CalendarSchemaType;
	pageId: number;
}) => {
	const [calendar] = await db
		.insert(calendarTable)
		.values({
			name: data.calendarName,
			pageId,
		})
		.returning({ id: calendarTable.id });

	await Promise.all(
		data.events.map((item, index) =>
			db.insert(eventTable).values({
				days: item.days,
				month: item.month,
				content: item.content,
				redirectUrl: item.link,
				calendarId: calendar.id,
				createdBy: "system",
				order: index,
			}),
		),
	);
};

const editCalendar = async ({
	data,
	calendarId,
}: {
	data: CalendarSchemaType;
	calendarId: number;
}) => {
	if (data.calendarName)
		await db
			.update(calendarTable)
			.set({ name: data.calendarName })
			.where(eq(calendarTable.id, calendarId));

	const incomingIds = data.events
		.map((e) => e.id)
		.filter((id): id is number => id !== undefined);

	// Deleta apenas os eventos removidos no form
	if (incomingIds.length > 0) {
		await db
			.delete(eventTable)
			.where(
				and(
					eq(eventTable.calendarId, calendarId),
					notInArray(eventTable.id, incomingIds),
				),
			);
	} else {
		await db.delete(eventTable).where(eq(eventTable.calendarId, calendarId));
	}

	await Promise.all(
		data.events.map((item, index) => {
			if (item.id) {
				// Evento existente → atualiza preservando order do drag and drop
				return db
					.update(eventTable)
					.set({
						days: item.days,
						month: item.month,
						content: item.content,
						redirectUrl: item.link,
						expired: item.expired,
						important: item.important,
						order: index, // 👈 usa order do dnd, fallback pro index
					})
					.where(eq(eventTable.id, item.id));
			}

			// Evento novo → vai pro final
			return db.insert(eventTable).values({
				days: item.days,
				month: item.month,
				content: item.content,
				redirectUrl: item.link,
				expired: item.expired,
				important: item.important,
				calendarId,
				createdBy: "system",
				order: index, // 👈 idem
			});
		}),
	);
};

const getCalendar = async ({
	calendarId,
}: {
	calendarId: number;
}): Promise<Calendar[]> => {
	const rows = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.calendarId, calendarId))
		.orderBy(asc(eventTable.order));

	return rows.map((row) => ({ ...row, month: row.month as Month }));
};

const deleteCalendar = async ({ calendarId }: { calendarId: number }) => {
	await db.delete(calendarTable).where(eq(calendarTable.id, calendarId));
};

const updateEventsOrder = async (events: { id: number; order: number }[]) =>
	await Promise.all(
		events.map(({ id, order }) =>
			db.update(eventTable).set({ order }).where(eq(eventTable.id, id)),
		),
	);

export {
	deleteCalendar,
	editCalendar,
	getCalendar,
	saveCalendar,
	updateEventsOrder,
};
