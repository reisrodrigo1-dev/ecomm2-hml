import { DeleteCalendar } from "@/components/admin/calendar/delete-calendar";
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { getCalendar } from "@/services/service-calendar";
import serviceSession from "@/services/service-session";

interface CalendarProps {
	// calendar?: Calendar[];
	title?: string;
	caption?: string;
	calendarId?: number;
}

const Calendar = async ({
	// calendar,
	caption,
	title = "Cronograma",
	calendarId,
}: CalendarProps) => {
	const calendar = await getCalendar({ calendarId: calendarId! });
	const session = await serviceSession();

	return (
		<div className="col w-full gap-4 md:max-w-7xl">
			<h3 className="text-center font-bold text-lg">{title}</h3>

			<div className="overflow-hidden rounded-xl shadow-sm">
				<Table className="rounded-xl text-center">
					{caption && <TableCaption>{caption}</TableCaption>}
					<TableHeader>
						<TableRow className="bg-red-800 *:text-center *:text-white hover:bg-red-800">
							<TableHead>Datas</TableHead>
							<TableHead>Eventos</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{calendar.map((item) => (
							<TableRow
								key={item.id}
								className={cn(
									"bg-background",
									item.important && "bg-neutral-200 dark:bg-neutral-800",
								)}
							>
								<TableCell>
									{item.days}
									{item?.month ? ` / ${item?.month}` : ""}
								</TableCell>
								<TableCell>{item.content}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>
			{session?.user.Role === "ADMIN" && (
				<DeleteCalendar
					calendarId={calendarId!}
					calendarName={title}
				/>
			)}
		</div>
	);
};

export { Calendar, type CalendarProps };
