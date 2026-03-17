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
				days: item.day,
				month: item.month,
				content: item.content,
				redirectUrl: item.link,
				calendarId: calendar.id,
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

export { deleteCalendar, getCalendar, saveCalendar };
