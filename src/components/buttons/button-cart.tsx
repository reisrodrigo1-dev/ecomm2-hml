"use client";
import { ShoppingCartIcon } from "@phosphor-icons/react/dist/ssr";
import { CartSheet } from "@/components/cart/cart-sheet";
import { Spinner } from "@/components/special/spinner";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import DATA from "@/constants/nav-constants.json";
import { useCartData } from "@/hooks/handle-fetch-cart";

const ButtonCart = () => {
	const { products, isLoading } = useCartData();
	const { CART } = DATA;

	return (
		<CustomTooltip content={CART.TOOL_TIP_TEXT}>
			<CartSheet>
				<Button
					variant={"secondary"}
					className="relative aspect-square rounded-full p-3"
				>
					{isLoading && (
						<span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-accent-primary text-accent text-xs">
							<Spinner />
						</span>
					)}
					{products.length > 0 && (
						<span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-accent-primary text-accent text-xs">
							{products?.length}
						</span>
					)}
					<ShoppingCartIcon size={20} />
				</Button>
			</CartSheet>
		</CustomTooltip>
	);
};

export { ButtonCart };
