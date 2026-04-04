"use client";

import { MessageCircle, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useExitIntentModalStore } from "@/store/exit-intent-modal-store";

const WHATSAPP_SPECIALIST_URL = "https://api.whatsapp.com/send?phone=5511991884370";

const ExitIntentModal = () => {
	const { isOpen, setIsOpen } = useExitIntentModalStore();

	return (
		<Dialog
			open={isOpen}
			onOpenChange={setIsOpen}
		>
			<DialogContent
				showCloseButton={false}
				className="overflow-hidden border-0 bg-transparent p-0 shadow-none sm:max-w-lg"
			>
				<div className="relative rounded-2xl border border-emerald-100 bg-linear-to-br from-white via-emerald-50/60 to-white p-5 ring-1 ring-black/5">
					<div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-emerald-200/30 to-transparent" />

					<Button
						type="button"
						variant="outline"
						size="icon-sm"
						onClick={() => setIsOpen(false)}
						className="absolute top-3 right-3 z-10 border-emerald-200 bg-white/80 text-emerald-700 hover:bg-emerald-50"
					>
						<XIcon />
						<span className="sr-only">Fechar</span>
					</Button>

					<DialogHeader className="relative gap-3 pr-10">
						<div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-emerald-700 text-xs font-medium">
							<MessageCircle className="size-3.5" />
							Atendimento em minutos
						</div>
						<DialogTitle className="text-balance text-xl leading-tight sm:text-2xl">
							Vai deixar essa oportunidade passar?
						</DialogTitle>
						<DialogDescription className="text-pretty text-[15px] leading-relaxed text-foreground/80">
							Nosso time está pronto pra te ajudar a escolher o melhor caminho na
							sua aprovação.
						</DialogDescription>
				</DialogHeader>

					<Button
						asChild
						size="lg"
						className="relative z-10 mt-5 h-11 w-full rounded-xl bg-[#25D366] font-semibold text-white shadow-[0_10px_20px_rgba(37,211,102,0.25)] hover:bg-[#1fb558]"
					>
						<a
							href={WHATSAPP_SPECIALIST_URL}
							target="_blank"
							rel="noreferrer"
							onClick={() => setIsOpen(false)}
						>
							Falar com especialista
						</a>
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export { ExitIntentModal };
