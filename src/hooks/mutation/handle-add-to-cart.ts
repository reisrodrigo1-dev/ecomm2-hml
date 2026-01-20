import { sendGTMEvent } from "@next/third-parties/google";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { CartError } from "@/errors";
import { useCartData } from "@/hooks/handle-fetch-cart";
import { isPmg } from "@/lib/utils";
import { addCartItemService } from "@/services/service-cart";
import { getSingleProductBySlug } from "@/services/service-products";
import { useModal } from "@/store/modal-store";
import { useProductTree } from "@/store/product-tree-store";

interface AddToCartParams {
	URLKey: string;
	childProduct?: Product;
}

const useAddCartItem = () => {
	const { addProduct, handleTreeOpen } = useProductTree();
	const { handleLoginModalOpen } = useModal();
	const { products } = useCartData();
	const queryClient = useQueryClient();
	const router = useRouter();
	const session = useSession();

	const gtm = (productToAdd: Product) =>
		sendGTMEvent({
			event: "add_to_cart",
			ecommerce: {
				currency: "BRL",
				value: productToAdd.SpecialPrice,
				items: [
					{
						item_id: productToAdd.ProductId,
						item_name: productToAdd.Name,
						price: productToAdd.SpecialPrice,
						quantity: 1,
					},
				],
			},
		});

	const addToCart = async (product: Product) =>
		await addCartItemService({
			Qty: 1,
			Children: product.Children ?? [],
			Selected: true,
			SKU: product.SKU,
		});

	const validation = (URLKey: Product["URLKey"]) => {
		if (session.status === "loading") throw new CartError("LOADING");

		if (session.status === "unauthenticated")
			throw new CartError("UNAUTHORIZED");

		if (!URLKey) throw new CartError("NO_URL_KEY");

		if (products.find((item) => item.URLKey === URLKey))
			throw new CartError("DUPLICATED");
	};

	return useMutation({
		mutationKey: ["add-to-cart"],
		mutationFn: async ({ URLKey, childProduct }: AddToCartParams) => {
			validation(URLKey);

			if (childProduct) {
				await addToCart(childProduct);
				return { modal: false, isPmg: true, product: childProduct };
			}

			const res = await getSingleProductBySlug(URLKey);

			if (!res.ok) throw new Error(res.message as string);

			const product: Product = res.data;

			const isPmgC = isPmg(product);

			if (isPmgC) {
				addProduct({ product });
				return { modal: true, isPmg: false, product: null };
			}

			addToCart(product);

			await new Promise((resolve) => setTimeout(resolve, 1000)); // TODO <- Solução temporária
			return { modal: false, isPmg: false, product };
		},

		onSuccess: async (data) => {
			if (data.modal && !data.isPmg) return;
			if (!data.modal && data.isPmg) handleTreeOpen();

			if (data.product) gtm(data.product);

			await queryClient.invalidateQueries({
				queryKey: ["cart"],
				exact: true,
			});

			toast.success("Item adicionado ao carrinho!");
			router.push("/carrinho");
		},

		onError: (error) => {
			if (error instanceof CartError) {
				switch (error.errorCode) {
					case "DUPLICATED":
						break;
					case "UNAUTHORIZED":
						handleLoginModalOpen();
						break;
					case "NO_ITEM_TODELETE":
						break;
					case "NO_ORDER_ID":
						break;
					case "LOADING":
						break;
					case "NO_URL_KEY":
						break;
				}

				toast.error(error.message);
			}
		},
	});
};

export { useAddCartItem };
