import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { DotsSixVerticalIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";
import type { Control } from "react-hook-form";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Button } from "@/components/ui/button";
import {
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
	type CalendarSchemaType,
	MONTHS,
} from "@/lib/validation/calendar-form-validation";

interface EditRowsProps {
	fieldId: string;
	index: number;
	control: Control<CalendarSchemaType>;
	onRemove: (index: number) => void;
}

const SortableRow = ({ control, fieldId, index, onRemove }: EditRowsProps) => {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: fieldId });

	return (
		<TableRow
			ref={setNodeRef}
			style={{
				transform: CSS.Transform.toString(transform),
				transition,
				opacity: isDragging ? 0.5 : 1,
				position: "relative",
				zIndex: isDragging ? 10 : undefined,
			}}
			className={cn("w-full bg-background")}
		>
			<TableCell className="w-8 cursor-grab px-2 text-muted-foreground active:cursor-grabbing">
				<button
					type="button"
					{...attributes}
					{...listeners}
				>
					<DotsSixVerticalIcon size={18} />
				</button>
			</TableCell>

			<TableCell className="flex items-end gap-1">
				<InputFormCustom
					control={control}
					name={`events.${index}.days`}
					className="w-16"
				/>
				<FormField
					control={control}
					name={`events.${index}.month`}
					render={({ field }) => (
						<FormItem>
							<Select
								onValueChange={field.onChange}
								value={field.value}
							>
								<FormControl>
									<SelectTrigger className="w-24">
										<SelectValue />
									</SelectTrigger>
								</FormControl>
								<SelectContent>
									{MONTHS.map((month) => (
										<SelectItem
											key={month}
											value={month}
										>
											{month}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							<FormMessage />
						</FormItem>
					)}
				/>
			</TableCell>

			<TableCell>
				<InputFormCustom
					control={control}
					name={`events.${index}.content`}
				/>
			</TableCell>

			<TableCell>
				<FormField
					control={control}
					name={`events.${index}.important`}
					render={({ field }) => (
						<input
							className="size-5"
							type="checkbox"
							checked={field.value ?? false}
							onChange={(e) => field.onChange(e.target.checked)}
						/>
					)}
				/>
			</TableCell>

			<TableCell>
				<FormField
					control={control}
					name={`events.${index}.expired`}
					render={({ field }) => (
						<input
							className="size-5"
							type="checkbox"
							checked={field.value ?? false}
							onChange={(e) => field.onChange(e.target.checked)}
						/>
					)}
				/>
			</TableCell>

			<TableCell>
				<Button
					type="button"
					variant="ghost"
					size="icon"
					onClick={() => onRemove(index)}
				>
					<TrashIcon className="text-destructive" />
				</Button>
			</TableCell>
		</TableRow>
	);
};

export { SortableRow };
