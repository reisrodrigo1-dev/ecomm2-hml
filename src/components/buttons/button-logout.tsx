"use client";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart-store";

const ButtonLogout = () => {
	const { resetCart } = useCart();
	const { refresh } = useRouter();

	const { mutate: logoutHandle, isPending } = useMutation({
		mutationKey: ["logout"],
		mutationFn: async () => await signOut(),
		onError: ({ message }) => {
			toast.error(message);
			console.log(message);
			console.log("teste");
		},
		onSuccess: () => {
			console.log("teste");

			resetCart();
			refresh();
		},
	});

	return (
		<Button
			type="submit"
			variant={"ghost"}
			className="w-full p-0"
			onClick={() => logoutHandle()}
			disabled={isPending}
		>
			<div className="mx-2 flex w-full items-center justify-between gap-5">
				<SignOutIcon size={24} />
				<span className="text-xs">Sair da conta</span>
			</div>
		</Button>
	);
};

export { ButtonLogout };
