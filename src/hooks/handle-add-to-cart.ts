import { CartError } from "@/errors";
import { isProductAlreadyInCart } from "@/lib/cart-utils";
import { useCart } from "@/store/cart-store";
import { useModal } from "@/store/modal-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

const useHandleAddToCart = ({ URLKey }: { URLKey: string }) => {
	const { handleLoginModalOpen } = useModal();
	const { addCartItem, products } = useCart();
	const queryClient = useQueryClient();
	const router = useRouter();
	const session = useSession();

	const validateAddToCart = () => {
		switch (session.status) {
			case "loading":
				throw new CartError("LOADING");
			case "authenticated":
				break;
			case "unauthenticated":
				if (session) throw new CartError("UNAUTHORIZED");
		}

		if (isProductAlreadyInCart(products, URLKey))
			throw new CartError("DUPLICATED");
	};

	return useMutation({
		mutationKey: ["add-cart-item"],

		mutationFn: async () => {
			validateAddToCart();

			const result = await addCartItem({ URLKey });
			if (result?.redirect) router.push(result.redirect);
		},
		onSuccess: () =>
			queryClient.invalidateQueries({
				queryKey: ["cart"],
			}),
		onError: (e) => {
			if (e instanceof CartError) {
				toast.error(e.message);
				switch (e.errorCode) {
					case "UNAUTHORIZED":
						handleLoginModalOpen();
						break;
					case "DUPLICATED":
						break;
				}
			}

			if (e.message === "NEXT_REDIRECT")
				return toast.error("Erro ao autenticar, faça login novamente.");

			return toast.error(e.message);
		},
	});
};

export { useHandleAddToCart };
