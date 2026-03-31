"use client";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { saveCalendar } from "@/services/service-calendar";

const useSaveCalendar = () =>
	useMutation({
		mutationKey: ["calendar-save"],
		mutationFn: saveCalendar,
		onSuccess: () => toast.success("deu certo"),
		onError: ({ message, code }) => toast.error(`[${code}]: ${message}`),
	});

export { useSaveCalendar };
