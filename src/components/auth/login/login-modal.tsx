"use client";
import { useSession } from "next-auth/react";
import { LoginForm } from "@/components/auth/login/login-form";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/constants/config";
import { useModal } from "@/store/modal-store";
import { usePendingCart } from "@/store/pending-cart-store";
import Link from "next/link";
import type { ReactNode } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
} from "../../ui/dialog";
import { useMutationState } from "@tanstack/react-query";

const LoginModal = ({ children }: { children?: ReactNode }) => {
	const {
		isLoginModalOpen,
		isRegisterModalOpen,
		handleLoginModalOpen,
		handleRegisterModalOpen,
	} = useModal();
	const { status } = useSession();
	const { clearPendingItem, pendingItem } = usePendingCart();

	const loginMutation = useMutationState({
		filters: { mutationKey: ["login"] },
		select: (mutation) => mutation.state,
	});

	const isPending = !!loginMutation.find((item) => item.status === "pending");

	const handleOpenChange = (open: boolean) => {
		if (
			!open &&
			status !== "authenticated" &&
			pendingItem &&
			!isRegisterModalOpen
		) {
			clearPendingItem();
		}

		handleLoginModalOpen();
	};

	return (
		<Dialog
			open={isLoginModalOpen || isPending}
			onOpenChange={handleOpenChange}
		>
			{children && <DialogTrigger asChild>{children}</DialogTrigger>}
			<DialogPortal>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Bem vindo ao MeuCurso</DialogTitle>
						<DialogDescription>Entre com sua conta!</DialogDescription>
					</DialogHeader>
					<LoginForm />
					<div className="col">
						<Button
							variant={"ghost"}
							onClick={handleRegisterModalOpen}
							disabled={isPending}
						>
							Não tem uma conta?{" "}
							<strong className="underline">Crie uma agora!</strong>
						</Button>
						<Button
							asChild
							disabled={isPending}
							variant={"ghost"}
						>
							<Link href={LINKS.resetPassword}>
								Esqueceu a senha?
								<strong className="text-accent-primary underline">
									Resetar senha!
								</strong>
							</Link>
						</Button>
					</div>
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { LoginModal };
