"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTitle,
} from "@/components/ui/dialog";
import { eventStore } from "@/store/event-popup-store";

const PopUp = () => {
	const { isOpen, toggleOpen } = eventStore();

	return (
		<Dialog
			open={isOpen}
			onOpenChange={toggleOpen}
		>
			<DialogContent
				className={`max-w-[95vw] min-h-[300px] sm:min-h-[400px] gap-0 border-0 bg-[url(/popup/popup.svg)] bg-center bg-contain bg-no-repeat sm:max-w-200 p-2 sm:p-8 flex flex-col`}
			>
				<DialogTitle hidden>PopUp Carnaval</DialogTitle>

				{/* Espaço para a imagem */}
				<div className="flex-1"></div>

				{/* Botões na parte inferior */}
				<div className="flex flex-col gap-2 sm:flex-row sm:justify-around justify-center items-center font-semibold text-white sm:gap-20 mt-4">
					<DialogClose asChild>
						<Button
							size={"sm"}
							className="rounded-md border border-[#77530a] bg-linear-to-r from-[#77530a] via-[#ffd277] to-[#77530a] px-2 py-1 sm:px-8 sm:py-4 text-black text-[10px] sm:text-sm w-full sm:w-auto sm:max-w-[420px] h-8 sm:h-auto sm:min-h-[60px] whitespace-normal"
						>
							<Link href={"/categorias/oab-1-fase-46%C2%B0-exame"} className="text-center leading-tight block">
								Compre um curso e ganhe um treino de questões!
							</Link>
						</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button className="rounded-md border border-[#77530a] bg-linear-to-r from-[#77530a] via-[#ffd277] to-[#77530a] px-2 py-1 sm:px-6 sm:py-4 text-black text-[10px] sm:text-base w-full sm:w-auto sm:max-w-[180px] h-8 sm:h-auto sm:min-h-[60px]">
							<Link href={"/categorias/pos-graduacao-promo"} className="text-center">Pós por 999!</Link>
						</Button>
					</DialogClose>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export { PopUp };
