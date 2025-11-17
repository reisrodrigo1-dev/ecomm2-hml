// hooks/cart/useDeleteCartItem.ts
import { deleteCartItem } from "@/services/service-cart";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface DeleteCartItemParams {
	sku: string;
}

const useDeleteCartItem = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationKey: ["delete-item"],
		mutationFn: async ({ sku }: DeleteCartItemParams) => {
			const data = queryClient.getQueryData<ResponseQueryCart>(["cart"]);

			const res = await deleteCartItem({ orderId: data?.orderId, sku });

			if (!res.ok) throw new Error(res.message || "Erro ao remover item");

			return { sku };
		},

		onMutate: async ({ sku }) => {
			// 1. Cancela queries em andamento
			await queryClient.cancelQueries({ queryKey: ["cart"] });

			// 2. Salva estado anterior (snapshot)
			const previousCart = queryClient.getQueryData<ResponseQueryCart>([
				"cart",
			]);

			// 3. Atualiza otimisticamente
			queryClient.setQueryData<ResponseQueryCart>(["cart"], (old) => {
				if (!old) return old;

				const updatedProducts = old.products.filter((item) => item.SKU !== sku);

				return {
					...old,
					products: updatedProducts,
				};
			});

			// 4. Retorna snapshot para usar no onError
			return { previousCart };
		},

		onError: (error, variables, context) => {
			if (context?.previousCart)
				queryClient.setQueryData(["cart"], context.previousCart);

			toast.error(error.message ?? "Erro ao remover item");
		},

		onSuccess: () => toast.success("Item removido com sucesso!"),

		onSettled: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
	});
};

export { useDeleteCartItem };
