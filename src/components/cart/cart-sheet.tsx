"use client";
import { priceBr } from "@/lib/utils";
import { ShoppingCartIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "../ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "../ui/sheet";
import { CartProductCard } from "./cart-product-card";
import { useCartData } from "@/hooks/handle-fetch-cart";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/special/spinner";

interface CartSheetProps {
	children: ReactNode;
}

const CartSheet = ({ children }: CartSheetProps) => {
	const { products, subtotal, isLoading } = useCartData();

	return (
		<Sheet>
			<SheetTrigger asChild>{children}</SheetTrigger>
			<SheetContent className="col gap-0 p-0">
				<SheetHeader className="border-b border-b-gray-400/20 p-6">
					<SheetTitle className="flex items-center gap-4">
						<ShoppingCartIcon
							size={24}
							weight="fill"
							className="text-accent-primary"
						/>
						<span>
							{products.length > 1
								? `${products.length} items`
								: products.length === 1 && "1 item"}
						</span>
					</SheetTitle>
					<SheetDescription className="sr-only">
						Barra lateral de carrinho
					</SheetDescription>
				</SheetHeader>
				<div className="col flex-1 items-center gap-3 overflow-auto p-3">
					{products.map((items) => (
						<CartProductCard
							key={items.SKU}
							product={items}
						/>
					))}

					{isLoading &&
						[1, 2].map((item) => (
							<Skeleton
								className="h-24 w-90"
								key={item}
							/>
						))}
					{!isLoading && products.length <= 0 && (
						<div>Não há items no carrinho</div>
					)}
				</div>

				{products.length > 0 && (
					<SheetFooter className="p-4 sm:justify-center">
						<SheetClose asChild>
							<Button
								asChild
								variant={"mc"}
								className="flex w-full"
							>
								<Link href={"/carrinho"}>
									{isLoading && <Spinner />}
									{!isLoading && `Carrinho ${priceBr(subtotal)}`}
								</Link>
							</Button>
						</SheetClose>
					</SheetFooter>
				)}
			</SheetContent>
		</Sheet>
	);
};

export { CartSheet, type CartSheetProps };
