"use client";
import { CartSheet } from "@/components/cart/cart-sheet";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import DATA from "@/constants/nav-constants.json";
import { useFetchCart } from "@/hooks/handle-fetch-cart";
import { ShoppingCart } from "lucide-react";

const ButtonCart = () => {
	const { data } = useFetchCart();
	const { CART } = DATA;

	console.log(data);

	return (
		<CustomTooltip content={CART.TOOL_TIP_TEXT}>
			<CartSheet>
				<Button
					variant={"secondary"}
					className="relative aspect-square rounded-full p-3"
				>
					{data && data.products.length > 0 && (
						<span className="-top-2 -right-2 absolute flex size-5 items-center justify-center rounded-full bg-accent-primary text-accent text-xs">
							{data.products?.length}
						</span>
					)}
					<ShoppingCart size={20} />
				</Button>
			</CartSheet>
		</CustomTooltip>
	);
};

export { ButtonCart };
