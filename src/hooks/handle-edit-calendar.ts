"use client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { editCalendar } from "@/services/service-calendar";

const useEditCalendar = () => {
	const { refresh } = useRouter();

	return useMutation({
		mutationKey: ["edit-calendar"],
		mutationFn: editCalendar,
		onError: ({ message }) => toast.error(`Algo deu errado: ${message}`),
		onSuccess: () => {
			toast.success("Calendário atualizado com sucesso.");
			refresh();
		},
	});
};

export { useEditCalendar };
