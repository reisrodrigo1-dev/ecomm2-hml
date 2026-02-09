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
				className={`h-100 gap-0 border-0 bg-[url(/popup/popup.svg)] bg-center bg-contain bg-no-repeat sm:max-w-200`}
			>
				<DialogTitle hidden>PopUp Carnaval</DialogTitle>

				<div className="flex justify-around self-end font-semibold text-white sm:gap-20">
					<DialogClose asChild>
						<Button
							size={"lg"}
							className="rounded-md border border-[#77530a] bg-linear-to-r from-[#77530a] via-[#ffd277] to-[#77530a] px-4 py-2 text-black"
						>
							<Link href={"/categorias/oab-1-fase-46%C2%B0-exame"}>
								Compre um curso e ganhe um treino de questões!
							</Link>
						</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button className="rounded-md border border-[#77530a] bg-linear-to-r from-[#77530a] via-[#ffd277] to-[#77530a] px-4 py-2 text-black">
							<Link href={"/categorias/pos-graduacao-promo"}>Pós por 999!</Link>
						</Button>
					</DialogClose>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export { PopUp };
