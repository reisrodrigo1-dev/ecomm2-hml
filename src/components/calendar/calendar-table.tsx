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

const CalendarTable = ({
	rows,
	caption,
}: {
	rows: Calendar[];
	caption?: string;
}) => (
	<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_55px_-35px_rgba(15,23,42,0.55)]">
		<Table className="rounded-2xl text-center">
			{caption && <TableCaption>{caption}</TableCaption>}
			<TableHeader>
				<TableRow className="bg-gradient-to-r from-red-700 via-red-600 to-orange-500 *:border-none *:text-center *:font-semibold *:text-white hover:brightness-105">
					<TableHead className="w-48">Datas</TableHead>
					<TableHead>Eventos</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{rows.map((item) => (
					<TableRow
						key={item.id}
						className={cn(
							"border-b border-slate-200 bg-white transition-colors hover:bg-slate-50/80",
							item.expired && "bg-slate-100/60 text-slate-400 line-through",
							item.important && "bg-red-50/70",
						)}
					>
						<TableCell className="font-semibold text-slate-700 text-sm sm:text-base">
							<span className="inline-flex min-w-24 justify-center rounded-md border border-slate-200 bg-slate-50 px-2 py-1">
								{item.days}
								{item?.month ? ` / ${item?.month}` : ""}
							</span>
						</TableCell>
						<TableCell className="text-slate-700 text-sm leading-relaxed sm:text-base">
							{item.content}
							{item.important && (
								<span className="ml-2 inline-flex rounded-full border border-red-200 bg-red-100 px-2 py-0.5 font-semibold text-[10px] text-red-700 uppercase tracking-wide">
									Destaque
								</span>
							)}
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	</div>
);

export { CalendarTable };
