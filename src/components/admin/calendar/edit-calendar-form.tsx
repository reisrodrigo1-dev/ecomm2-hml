"use client";

import {
	DndContext,
	type DragEndEvent,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import {
	SortableContext,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusCircleIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { useFieldArray, useForm } from "react-hook-form";
import { SortableRow } from "@/components/admin/calendar/sortable-row";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
	Table,
	TableBody,
	TableCaption,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useEditCalendar } from "@/hooks/handle-edit-calendar";
import {
	type CalendarSchemaType,
	calendarSchema,
} from "@/lib/validation/calendar-form-validation";

interface EditCalendarFormProps {
	title?: string;
	caption?: string;
	calendarId: number;
	rows: Calendar[];
	onClose: () => void;
}

const EditCalendarForm = ({
	rows,
	caption,
	title,
	calendarId,
	onClose,
}: EditCalendarFormProps) => {
	const { mutate } = useEditCalendar();

	const form = useForm<CalendarSchemaType>({
		resolver: zodResolver(calendarSchema),
		defaultValues: {
			calendarName: title ?? "",
			events: rows,
		},
	});

	const { fields, append, remove, move } = useFieldArray({
		control: form.control,
		name: "events",
	});

	const sensors = useSensors(useSensor(PointerSensor));

	function handleDragEnd(event: DragEndEvent) {
		const { active, over } = event;
		if (!over || active.id === over.id) return;

		const oldIndex = fields.findIndex((f) => f.id === active.id);
		const newIndex = fields.findIndex((f) => f.id === over.id);

		move(oldIndex, newIndex);
	}

	const handleSubmit = async (data: CalendarSchemaType) =>
		mutate({ data, calendarId }, { onSuccess: onClose });

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(handleSubmit)}
				className="col w-full gap-4 md:max-w-7xl"
			>
				<div className="grid w-full grid-cols-3 items-center">
					<div />
					<InputFormCustom
						control={form.control}
						name="calendarName"
						className="text-center font-bold text-lg"
					/>
					<div className="flex justify-end">
						<Button
							type="button"
							variant="ghost"
							onClick={onClose}
						>
							<XIcon />
						</Button>
					</div>
				</div>

				<div className="overflow-hidden rounded-xl shadow-sm">
					<Table className="rounded-xl text-center">
						{caption && <TableCaption>{caption}</TableCaption>}
						<TableHeader>
							<TableRow className="bg-red-800 *:text-center *:text-white hover:bg-red-800">
								<TableHead className="w-8" />
								<TableHead>Datas</TableHead>
								<TableHead>Eventos</TableHead>
								<TableHead>Importante</TableHead>
								<TableHead>Expirado</TableHead>
								<TableHead>Excluir</TableHead>
							</TableRow>
						</TableHeader>

						<DndContext
							sensors={sensors}
							collisionDetection={closestCenter}
							onDragEnd={handleDragEnd}
						>
							<SortableContext
								items={fields.map((f) => f.id)}
								strategy={verticalListSortingStrategy}
							>
								<TableBody>
									{fields.map((field, index) => (
										<SortableRow
											key={field.id}
											fieldId={field.id}
											index={index}
											control={form.control}
											onRemove={remove}
										/>
									))}
								</TableBody>
							</SortableContext>
						</DndContext>
					</Table>
				</div>

				<div className="flex gap-2 self-end">
					<Button
						type="button"
						variant="outline"
						onClick={() =>
							append({ content: "", days: "", link: "", month: "Jan" })
						}
					>
						<PlusCircleIcon />
						Adicionar linha
					</Button>
					<Button type="submit">Salvar</Button>
				</div>
			</form>
		</Form>
	);
};

export { EditCalendarForm, type EditCalendarFormProps };
