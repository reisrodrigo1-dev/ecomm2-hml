import { AdminCalendar } from "@/components/admin/calendar/admin-calendar";
import { Calendar } from "@/components/calendar/calendar";
import { getCalendar } from "@/services/service-calendar";
import serviceSession from "@/services/service-session";

interface CalendarWrapperProps {
	calendarId: number;
	title?: string;
}

const CalendarWrapper = async ({ calendarId, title }: CalendarWrapperProps) => {
	const rows = await getCalendar({ calendarId });
	const session = await serviceSession();
	const isAdmin = session?.user.Role === "ADMIN";

	if (isAdmin)
		return (
			<AdminCalendar
				calendarId={calendarId}
				title={title}
				rows={rows}
			/>
		);

	return (
		<Calendar
			calendarId={calendarId}
			title={title}
			rows={rows}
		/>
	);
};

export { CalendarWrapper, type CalendarWrapperProps };
