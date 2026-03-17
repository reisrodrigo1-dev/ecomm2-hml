"use client";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteCalendar } from "@/services/service-calendar";

const useDeleteCalendar = () =>
	useMutation({
		mutationKey: ["calendar-save"],
		mutationFn: deleteCalendar,
		onSuccess: () => toast.success("Calendário excluido com sucesso."),
	});

export { useDeleteCalendar };
