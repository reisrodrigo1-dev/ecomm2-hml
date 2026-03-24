"use server";
import { eq } from "drizzle-orm";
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
		data.events.map((item) =>
			db.insert(eventTable).values({
				days: item.days,
				month: item.month,
				content: item.content,
				redirectUrl: item.link,
				calendarId: calendar.id,
				createdBy: "system",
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
	console.log(data.events);

	if (data.calendarName)
		await db
			.update(calendarTable)
			.set({ name: data.calendarName })
			.where(eq(calendarTable.id, calendarId));

	await db.delete(eventTable).where(eq(eventTable.calendarId, calendarId));

	await Promise.all(
		data.events.map((item) =>
			db.insert(eventTable).values({
				days: item.days,
				month: item.month,
				content: item.content,
				redirectUrl: item.link,
				expired: item.expired,
				important: item.important,
				calendarId,
				createdBy: "system",
			}),
		),
	);
};

const getCalendar = async ({ calendarId }: { calendarId: number }) => {
	return await db.query.eventTable.findMany({
		where: eq(eventTable.calendarId, calendarId),
	});
};

const deleteCalendar = async ({ calendarId }: { calendarId: number }) => {
	await db.delete(calendarTable).where(eq(calendarTable.id, calendarId));
};

export { deleteCalendar, editCalendar, getCalendar, saveCalendar };
