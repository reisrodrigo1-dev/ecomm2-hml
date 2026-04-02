import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import {
	type LoginSchemaType,
	loginSchema,
} from "@/lib/validation/form-validation";
import { replayPendingCart } from "@/lib/replay-pending-cart";
import { login } from "@/services/service-auth";
import { useModal } from "@/store/modal-store";
import { usePendingCart } from "@/store/pending-cart-store";

const useLogin = () => {
	const clientQuery = useQueryClient();
	const { handleLoginModalOpen } = useModal();
	const session = useSession();
	const router = useRouter();

	return useMutation({
		mutationKey: ["login"],
		mutationFn: async (data: LoginSchemaType) => {
			const { success, data: credentials, error } = loginSchema.safeParse(data);
			if (!success) throw new Error(error.message);

			const { message, ok } = await login({
				email: credentials.email,
				password: credentials.password,
			});

			if (!ok && message) throw new Error(message);
		},

		onSuccess: async () => {
			await session.update();

			const { pendingItem, clearPendingItem } = usePendingCart.getState();

			if (pendingItem) {
				try {
					await replayPendingCart(pendingItem);
					clearPendingItem();
					toast.success("Item adicionado ao carrinho após login!");
				} catch (error) {
					clearPendingItem();
					toast.error(
						error instanceof Error
							? error.message
							: "Erro ao adicionar item pendente ao carrinho.",
					);
				}
			}

			router.refresh();
			await clientQuery.invalidateQueries({ queryKey: ["cart"] });
			handleLoginModalOpen();

			if (pendingItem?.redirectToCart) {
				router.push("/checkout");
			}

			toast.success("Você entrou");
		},
		onError: ({ message }) => toast.error(message),
	});
};

export { useLogin };
