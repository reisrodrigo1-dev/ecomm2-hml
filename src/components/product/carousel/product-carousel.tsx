import Link from "next/link";
import { memo } from "react";
import { Button } from "../../ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../../ui/carousel";
import { ProductCard } from "../card/product-card";
import { ProductCardShowcaseLayout } from "../card/product-card-showcase-layout";
import { cn } from "@/lib/utils";

interface ProductProductProps {
	products: Array<
		ProductList & {
			ProductEcommerceAttributes?: string | JSON;
			Description?: string | null;
			ShortDescription?: string | null;
		}
	>;
	categoryUrl?: string;
	categoryName?: string;
	itemsPerView?: number;
	background?: "bright" | "dark" | "default";
	cardVariant?: "default" | "showcase-layout";
}

const ProductCarousel = memo(
	({
		products,
		categoryUrl,
		categoryName,
		itemsPerView = 3,
		background = "default",
		cardVariant = "default",
	}: ProductProductProps) => {
		const howManyItems = () => {
			switch (true) {
				case itemsPerView === 4 && products.length > 3:
					return 4;
				case itemsPerView === 3 && products.length >= 3:
					return 3;
				case itemsPerView === 2 && products.length >= 2:
					return 2;
				case itemsPerView > 3 && products.length <= 3:
					return products.length;
			}
		};

		const showItemsPerView = howManyItems();

		return (
			<Carousel
				opts={{
					align: "start",
					skipSnaps: true,
				}}
				className={cn(
					"flex w-full max-w-xs flex-col lg:max-w-xl",
					showItemsPerView === 4 && "xl:max-w-7xl",
					showItemsPerView === 3 && "xl:max-w-5xl",
					showItemsPerView === 2 && "xl:max-w-5xl",
					showItemsPerView === 1 && "items-center",
				)}
			>
				<CarouselContent className="md:flex md:justify-start">
					{products.map((item) => (
						<CarouselItem
							className={cn(
								"flex min-w-75 justify-center",
								showItemsPerView === 4 && "lg:basis-1/4",
								showItemsPerView === 3 && "lg:basis-1/3",
								showItemsPerView === 2 && "lg:basis-1/2",
							)}
							key={item.ProductId}
						>
							<div className="h-full w-full max-w-75 py-2 pl-4 md:pl-7">
								{cardVariant === "showcase-layout" ? (
									<ProductCardShowcaseLayout product={item} />
								) : (
									<ProductCard product={item} />
								)}
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
				{products.length > 3 && (
					<div className="max-sm:relative">
						<CarouselPrevious className="max-sm:-top-50 max-sm:right-80" />
						<CarouselNext className="max-sm:-top-50 max-sm:left-80" />
					</div>
				)}
				{categoryUrl && products.length > 4 && (
					<div className="flex justify-end px-2">
						<Button
							asChild
							variant={"outline"}
							type="button"
						>
							<Link href={`/categorias/${categoryUrl}`}>Ver mais</Link>
						</Button>
					</div>
				)}
			</Carousel>
		);
	},
);

export { ProductCarousel };
