import { CalendarTable } from "@/components/calendar/calendar-table";

interface CalendarProps {
	title?: string;
	caption?: string;
	calendarId: number;
	rows: Calendar[];
}

const Calendar = ({ caption, title = "Cronograma", rows }: CalendarProps) => {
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
