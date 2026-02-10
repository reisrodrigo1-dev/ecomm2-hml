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
				className={`flex min-h-75 max-w-[95vw] flex-col gap-0 border-0 bg-[url(/popup/popup.svg)] bg-center bg-cover bg-no-repeat p-2 sm:min-h-100 sm:max-w-200 sm:bg-contain sm:p-8`}
			>
				<DialogTitle hidden>PopUp Carnaval</DialogTitle>

				{/* Espaço para a imagem */}
				<div className="flex-1"></div>

				{/* Botões na parte inferior */}
				<div className="mt-4 flex flex-col items-center justify-center gap-2 font-semibold text-white sm:flex-row sm:justify-around sm:gap-20">
					<DialogClose asChild>
						<Button
							size={"sm"}
							className="h-8 w-full whitespace-normal rounded-md border border-[#77530a] bg-linear-to-r from-[#77530a] via-[#ffd277] to-[#77530a] px-2 py-1 text-[10px] text-black sm:h-auto sm:min-h-[60px] sm:w-auto sm:max-w-[420px] sm:px-8 sm:py-4 sm:text-sm"
						>
							<Link
								href={"/categorias/oab-1-fase-46%C2%B0-exame"}
								className="block text-center leading-tight"
							>
								Compre um curso e ganhe um treino de questões!
							</Link>
						</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button className="h-8 w-full rounded-md border border-[#77530a] bg-linear-to-r from-[#77530a] via-[#ffd277] to-[#77530a] px-2 py-1 text-[10px] text-black sm:h-auto sm:min-h-[60px] sm:w-auto sm:max-w-[180px] sm:px-6 sm:py-4 sm:text-base">
							<Link
								href={"/categorias/pos-graduacao-promo"}
								className="text-center"
							>
								Pós por 999!
							</Link>
						</Button>
					</DialogClose>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export { PopUp };
