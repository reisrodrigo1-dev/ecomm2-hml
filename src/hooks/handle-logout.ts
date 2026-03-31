import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const useLogout = () => {
	const clientQuery = useQueryClient();
	const session = useSession();
	const router = useRouter();

	return useMutation({
		mutationKey: ["logout"],
		mutationFn: async () => {
			clientQuery.cancelQueries({ queryKey: ["cart"] });
			clientQuery.removeQueries({ queryKey: ["cart"] });
			clientQuery.setQueryData(["cart"], null);
			await signOut({ redirect: false });
		},

		onSuccess: () => {
			clientQuery.clear();
			session.update();
			router.refresh();
			toast.success("Você saiu com sucesso!");
		},
		onError: ({ message }) => toast.error(message),
	});
};

export { useLogout };
