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
				{rows.map((item) => (
					<TableRow
						key={item.id}
						className={cn(
							"bg-background",
							item.expired && "text-gray-300 line-through brightness-95",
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
);

export { CalendarTable };
