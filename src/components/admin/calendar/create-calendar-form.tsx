"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	PlusCircleIcon,
	TrashIcon,
	X,
	XIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useSaveCalendar } from "@/hooks/handle-save-calendar";
import {
	type CalendarSchemaType,
	MONTHS,
	calendarSchema,
} from "@/lib/validation/calendar-form-validation";

const CreateCalendarForm = ({ pageId }: { pageId: number }) => {
	const { mutate } = useSaveCalendar();
	const [isOpen, setIsOpen] = useState(false);

	const form = useForm<CalendarSchemaType>({
		resolver: zodResolver(calendarSchema),
		defaultValues: {
			calendarName: "",
			events: [{ content: "", day: "", link: "", month: "Jan" }],
		},
	});

	const { remove, append, fields } = useFieldArray({
		control: form.control,
		name: "events",
	});

	const handleSubmit = async (data: CalendarSchemaType) => {
		mutate({ data, pageId: pageId });
	};

	if (!isOpen)
		return <Button onClick={() => setIsOpen(true)}>Inserir calendário</Button>;

	if (isOpen)
		return (
			<Card>
				<CardHeader>
					<CardTitle>
						<div className="flex justify-between">
							Adicionar novo calendário
							<Button
								variant={"ghost"}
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
							className="col gap-5"
						>
							<InputFormCustom
								control={form.control}
								name="calendarName"
								label="Nome do novo calendário"
							/>
							<Separator />
							<div className="col gap-5">
								{fields.map((item, index) => (
									<div
										key={item.id}
										className="grid grid-cols-12 items-end gap-3"
									>
										<InputFormCustom
											control={form.control}
											className="col-span-1"
											name={`events.${index}.day`}
											label="Dia"
										/>

										<FormField
											control={form.control}
											name={`events.${index}.month`}
											render={({ field }) => (
												<FormItem className="col-span-1">
													<FormLabel>Mês</FormLabel>
													<Select
														onValueChange={field.onChange}
														defaultValue={field.value}
													>
														<FormControl>
															<SelectTrigger>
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
										<InputFormCustom
											name={`events.${index}.content`}
											control={form.control}
											className="col-span-4"
											label="Conteúdo"
										/>
										<InputFormCustom
											className="col-span-4"
											control={form.control}
											name={`events.${index}.link`}
											label="Link"
										/>
										<Button
											onClick={() => remove(index)}
											className="col-span-1/2"
											variant={"destructive"}
											size={"lg"}
										>
											<TrashIcon />
										</Button>
									</div>
								))}
								<Button
									type="button"
									onClick={() =>
										append({ content: "", day: "", link: "", month: "Jan" })
									}
								>
									<PlusCircleIcon />
								</Button>
							</div>
							<Button
								type="submit"
								variant={"ghost"}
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
