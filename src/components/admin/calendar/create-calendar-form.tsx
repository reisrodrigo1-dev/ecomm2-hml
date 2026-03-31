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
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { SortableRow } from "@/components/admin/calendar/sortable-row";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useSaveCalendar } from "@/hooks/handle-save-calendar";
import {
	type CalendarSchemaType,
	calendarSchema,
} from "@/lib/validation/calendar-form-validation";

const CreateCalendarForm = ({ pageId }: { pageId: number }) => {
	const { mutate } = useSaveCalendar();
	const [isOpen, setIsOpen] = useState(false);
	const { refresh } = useRouter();

	const form = useForm<CalendarSchemaType>({
		resolver: zodResolver(calendarSchema),
		defaultValues: {
			calendarName: "",
			events: [{ content: "", days: "", link: "", month: "Jan" }],
		},
	});

	const { remove, append, fields, move } = useFieldArray({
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
		mutate(
			{ data, pageId },
			{
				onSuccess: () => {
					setIsOpen(false);
					refresh();
				},
			},
		);

	if (!isOpen)
		return <Button onClick={() => setIsOpen(true)}>Inserir calendário</Button>;

	return (
		<Card className="w-full">
			<CardHeader>
				<CardTitle>
					<div className="flex justify-between">
						Adicionar novo calendário
						<Button
							variant="ghost"
							onClick={() => setIsOpen(false)}
						>
							<XIcon />
						</Button>
					</div>
				</CardTitle>
				<CardDescription>Adicione quantos campos quiser</CardDescription>
			</CardHeader>
			<CardContent>
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(handleSubmit)}
						className="col w-full gap-5"
					>
						<InputFormCustom
							control={form.control}
							name="calendarName"
							label="Nome do novo calendário"
						/>
						<Separator />
						<Table>
							<TableHeader>
								<TableRow>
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
									{fields.map((item, index) => (
										<SortableRow
											key={item.id}
											fieldId={item.id}
											index={index}
											control={form.control}
											onRemove={remove}
										/>
									))}
								</SortableContext>
							</DndContext>
						</Table>

						<Button
							type="button"
							onClick={() =>
								append({ content: "", days: "", link: "", month: "Jan" })
							}
						>
							<PlusCircleIcon />
						</Button>

						<Button
							type="submit"
							variant="ghost"
						>
							Salvar
						</Button>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
};

export { CreateCalendarForm };
