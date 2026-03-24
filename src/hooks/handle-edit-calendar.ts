"use client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { CalendarSchemaType } from "@/lib/validation/calendar-form-validation";
import { editCalendar } from "@/services/service-calendar";

const useEditCalendar = () => {
	const { refresh } = useRouter();

	return useMutation({
		mutationKey: ["edit-calendar"],
		mutationFn: async ({
			data,
			calendarId,
		}: {
			data: CalendarSchemaType;
			calendarId: number;
		}) => editCalendar({ data, calendarId }),
		onError: ({ message }) => toast.error(`Algo deu errado: ${message}`),
		onSuccess: () => {
			toast.success("Calendário atualizado com sucesso.");
			refresh();
		},
	});
};

export { useEditCalendar };
