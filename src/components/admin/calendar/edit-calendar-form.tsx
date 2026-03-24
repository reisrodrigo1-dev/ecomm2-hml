"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	PlusCircleIcon,
	TrashIcon,
	XIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useFieldArray, useForm } from "react-hook-form";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Button } from "@/components/ui/button";
import {
	Form,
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
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useEditCalendar } from "@/hooks/handle-edit-calendar";
// import { useEditCalendar } from "@/hooks/handle-edit-calendar";
import { cn } from "@/lib/utils";
import {
	type CalendarSchemaType,
	MONTHS,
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

	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: "events",
	});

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
								<TableHead>Datas</TableHead>
								<TableHead>Eventos</TableHead>
								<TableHead>Importante</TableHead>
								<TableHead>Expirado</TableHead>
								<TableHead>Excluir</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{fields.map((field, index) => (
								<TableRow
									key={field.id}
									className={cn("bg-background")}
								>
									<TableCell className="flex items-end gap-1">
										<InputFormCustom
											control={form.control}
											name={`events.${index}.days`}
											label="Dia"
											className="w-16"
										/>
										<FormField
											control={form.control}
											name={`events.${index}.month`}
											render={({ field }) => (
												<FormItem>
													<Select
														onValueChange={field.onChange}
														value={field.value}
													>
														<FormControl>
															<SelectTrigger className="w-24">
																<SelectValue placeholder="Mês" />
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
											control={form.control}
											name={`events.${index}.content`}
											label="Evento"
										/>
									</TableCell>

									<TableCell>
										<FormField
											control={form.control}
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
											control={form.control}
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
											onClick={() => remove(index)}
										>
											<TrashIcon className="text-destructive" />
										</Button>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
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
