"use client";
import { TrashIcon } from "@phosphor-icons/react/dist/ssr";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { useDeleteCalendar } from "@/hooks/handle-delete-calendar";

interface DeleteCalendarProps {
	calendarId: number;
	calendarName: string;
}

const DeleteCalendar = ({ calendarId, calendarName }: DeleteCalendarProps) => {
	const { mutate } = useDeleteCalendar();
	const { refresh } = useRouter();

	const handleDelete = async () => {
		mutate({ calendarId }, { onSuccess: refresh });
	};
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					size={"sm"}
					variant={"destructive"}
					className="self-end"
				>
					<TrashIcon />
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Excluir {calendarName}?</DialogTitle>
					<DialogDescription>
						Essa ação não pode ser desfeita.
					</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<Button
						onClick={handleDelete}
						variant={"destructive"}
						className="font-medium uppercase"
					>
						Excluir
					</Button>
					<DialogClose asChild>
						<Button className="font-medium uppercase">Fechar</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export { DeleteCalendar, type DeleteCalendarProps };
