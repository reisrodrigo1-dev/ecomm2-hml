"use client";
import { HeartStraightIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { ProductLabel } from "./product-label";
import { DiscountBadge } from "@/components/price/discount-badge";
import { Price } from "@/components/price/price";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Skeleton } from "@/components/ui/skeleton";
import { FrontendType } from "@/constants/categories-data";
import {
	buyButtonText,
	colorMap,
	productGroup,
} from "@/constants/products-data";
import { useAddCartItem } from "@/hooks/mutation/handle-add-to-cart";
import { cn } from "@/lib/utils";

interface ProductCardProps {
	product: ProductList;
	className?: string;
}

const ProductCard = memo(({ product, className }: ProductCardProps) => {
	const { mutate: handleAddToCart, isPending } = useAddCartItem();

	const route = `/produto/${product.URLKey}`;

	const buttonColor =
		colorMap[product.ApiEcommerceFrontEndTypes]?.color ?? "bg-green-500";
	const useAteOff =
		product.ApiEcommerceFrontEndTypes === FrontendType.OAB ||
		product.ApiEcommerceFrontEndTypes === FrontendType.OAB_2 ||
		product.ApiEcommerceFrontEndTypes === FrontendType.POS ||
		product.ApiEcommerceFrontEndTypes === FrontendType.NEW_POS;

	return (
		<Card
			className={cn(
				"col relative h-100 w-64 select-none overflow-hidden rounded-2xl border-accent shadow-md",
				className,
			)}
		>
			<DiscountBadge
				isPmg={product.ProductGroupId === productGroup.PMG}
				price={product.Price}
				specialPrice={product.SpecialPrice}
				useAteOff={useAteOff}
				className="absolute top-2 left-2 z-10 m-1 shadow-md"
			/>
			<CardHeader className="group relative h-full max-h-45 p-2 duration-200 hover:p-0">
				<Link
					href={route}
					className="group col relative"
				>
					<picture className="relative w-full overflow-hidden">
						<AspectRatio
							ratio={3 / 2}
							className="relative"
						>
							{product.SmallImageUrl && (
								<Image
									src={product.SmallImageUrl}
									fill
									loading="lazy"
									alt={product.Name}
									className="rounded-[8px]"
									sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 33vw"
								/>
							)}
							{!product.SmallImageUrl && (
								<Skeleton className="absolute size-full object-fill" />
							)}
						</AspectRatio>
						<ProductLabel
							className="absolute bottom-0 z-10 w-full p-3 text-center"
							name={product.Name}
						/>
					</picture>
				</Link>
			</CardHeader>
			<CardContent className="col flex-1 justify-center">
				<Price
					fullPrice={product.Price}
					price={product.SpecialPrice}
				/>
			</CardContent>
			<CardFooter className="flex justify-between">
				<Button
					onClick={() => handleAddToCart({ URLKey: product.URLKey })}
					className={`w-full flex-1 rounded-full dark:text-foreground ${buttonColor}`}
					variant={"mc"}
					disabled={isPending}
				>
					{isPending && <Spinner />}
					{!isPending && buyButtonText}
				</Button>
				{false && (
					<Button variant={"ghost"}>
						<HeartStraightIcon />
					</Button>
				)}
			</CardFooter>
		</Card>
	);
});

export { ProductCard, type ProductCardProps };
