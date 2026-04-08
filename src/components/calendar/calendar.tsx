import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { CalendarTable } from "@/components/calendar/calendar-table";

interface CalendarProps {
	title?: string;
	caption?: string;
	calendarId: number;
	rows: Calendar[];
}

const Calendar = ({ caption, title = "Cronograma", rows }: CalendarProps) => {
	const normalizedTitle = title.replace(/cronograma/gi, "Calendário");

	return (
		<div className="w-full md:max-w-7xl">
			<Accordion
				type="single"
				collapsible
				className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
			>
				<AccordionItem
					value="calendar-content"
					className="border-none"
				>
					<AccordionTrigger className="group px-4 py-3 text-left hover:no-underline [&>svg]:hidden sm:px-6">
						<div className="flex w-full items-center justify-between gap-4">
							<div className="col gap-1">
								<h3 className="font-bold text-lg text-slate-900 sm:text-xl">
									{normalizedTitle}
								</h3>
								<p className="text-slate-500 text-xs sm:text-sm">
									Acompanhe os marcos mais importantes da sua jornada de preparação.
								</p>
							</div>

							<div className="shrink-0 rounded-md bg-course-oab-primary px-4 py-2 text-center font-semibold text-sm text-white shadow-sm">
								<span className="group-data-[state=open]:hidden">Ver calendário</span>
								<span className="hidden group-data-[state=open]:inline">
									Fechar calendário
								</span>
							</div>
						</div>
					</AccordionTrigger>
					<AccordionContent className="px-4 pb-4 sm:px-6 sm:pb-6">
						<CalendarTable
							rows={rows}
							caption={caption}
						/>
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>
	);
};

export { Calendar, type CalendarProps };
