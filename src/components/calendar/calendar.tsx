import { CalendarTable } from "@/components/calendar/calendar-table";
import { getCalendar } from "@/services/service-calendar";

interface CalendarProps {
	title?: string;
	caption?: string;
	calendarId: number;
}

const Calendar = async ({
	caption,
	title = "Cronograma",
	calendarId,
}: CalendarProps) => {
	const rows = await getCalendar({ calendarId });

	return (
		<div className="col w-full gap-4 md:max-w-7xl">
			<h3 className="text-center font-bold text-lg">{title}</h3>
			<CalendarTable
				rows={rows}
				caption={caption}
			/>
		</div>
	);
};

export { Calendar, type CalendarProps };
