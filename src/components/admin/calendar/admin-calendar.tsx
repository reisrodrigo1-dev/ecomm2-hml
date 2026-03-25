"use client";
import { useQuery } from "@tanstack/react-query";
import { Edit2Icon } from "lucide-react";
import { useState } from "react";
import { DeleteCalendar } from "@/components/admin/calendar/delete-calendar";
import { EditCalendarForm } from "@/components/admin/calendar/edit-calendar-form";
import { CalendarTable } from "@/components/calendar/calendar-table";
import { Button } from "@/components/ui/button";
import { getCalendar } from "@/services/service-calendar";

interface AdminCalendarProps {
	title?: string;
	caption?: string;
	calendarId: number;
}

const AdminCalendar = ({
	caption,
	title = "Cronograma",
	calendarId,
}: AdminCalendarProps) => {
	const [edit, setEdit] = useState(false);
	const { data: rows } = useQuery({
		queryKey: ["get-rows"],
		queryFn: () => getCalendar({ calendarId }),
	});

	if (edit && rows)
		return (
			<EditCalendarForm
				calendarId={calendarId}
				onClose={() => setEdit(false)}
				rows={rows}
				title={title}
			/>
		);

	return (
		<div className="col w-full gap-4 md:max-w-7xl">
			<h3 className="text-center font-bold text-lg">{title}</h3>
			{rows && (
				<CalendarTable
					rows={rows}
					caption={caption}
				/>
			)}
			<div className="flex gap-2 self-end">
				<Button onClick={() => setEdit(true)}>
					<Edit2Icon />
				</Button>
				<DeleteCalendar
					calendarId={calendarId}
					calendarName={title}
				/>
			</div>
		</div>
	);
};

export { AdminCalendar, type AdminCalendarProps };
