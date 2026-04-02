"use client";

import { NotePencilIcon } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { DeleteCalendar } from "@/components/admin/calendar/delete-calendar";
import { EditCalendarForm } from "@/components/admin/calendar/edit-calendar-form";
import { CalendarTable } from "@/components/calendar/calendar-table";
import { Button } from "@/components/ui/button";

interface AdminCalendarProps {
	title?: string;
	caption?: string;
	calendarId: number;
	rows: Calendar[];
}

const AdminCalendar = ({
	caption,
	title = "Cronograma",
	calendarId,
	rows,
}: AdminCalendarProps) => {
	const [edit, setEdit] = useState(false);

	if (edit)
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
			<CalendarTable
				rows={rows}
				caption={caption}
			/>
			<div className="flex gap-2 self-end">
				<Button onClick={() => setEdit(true)}>
					<NotePencilIcon />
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
