"use client";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/handle-logout";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr";

const ButtonLogout = () => {
	const { mutate: logout, isPending } = useLogout();

	return (
		<Button
			type="submit"
			variant={"ghost"}
			className="w-full p-0"
			onClick={() => logout()}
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
