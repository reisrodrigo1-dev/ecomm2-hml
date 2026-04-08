"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEventHandler } from "react";
import { Description } from "@/components/description/description";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Skeleton } from "@/components/ui/skeleton";
import { FrontendType } from "@/constants/categories-data";
import { colorMap } from "@/constants/products-data";
import { useAddCartItem } from "@/hooks/mutation/handle-add-to-cart";
import { cn, parseAttributes, priceBr } from "@/lib/utils";

interface ProductCardShowcaseLayoutProps {
	product: ProductList & {
		ProductEcommerceAttributes?: string | JSON;
		Description?: string | null;
		ShortDescription?: string | null;
	};
}

const ProductCardShowcaseLayout = ({
	product,
}: ProductCardShowcaseLayoutProps) => {
	const router = useRouter();
	const { mutate: handleAddToCart, isPending } = useAddCartItem();
	const isPosProduct =
		product.ApiEcommerceFrontEndTypes === FrontendType.POS ||
		product.ApiEcommerceFrontEndTypes === FrontendType.NEW_POS;
	const buttonColor =
		colorMap[product.ApiEcommerceFrontEndTypes as keyof typeof colorMap]?.color ||
		"bg-red-600";
	const [showFullDescription, setShowFullDescription] = useState(false);
	const [showAllFeatures, setShowAllFeatures] = useState(false);
	const attributesRaw = product.ProductEcommerceAttributes;
	const attributesString =
		typeof attributesRaw === "string"
			? attributesRaw
			: attributesRaw
				? JSON.stringify(attributesRaw)
				: "";

	const bigNumbers = parseAttributes(attributesString)
		.map((item) => [item.title, item.value].filter(Boolean).join(" - "))
		.filter(Boolean)
		.slice(0, 5);

	const normalizeDescriptionHtml = (value?: string | null) =>
		(value ?? "")
			.replace(/&amp;#(\d+);/g, "&#$1;")
			.replace(/&amp;nbsp;/gi, "&nbsp;");

	const descriptionHtml = normalizeDescriptionHtml(
		product.ShortDescription || product.Description,
	);

	const hasBigNumbers = bigNumbers.length > 0;
	const hasDescription = descriptionHtml.trim().length > 0;
	const canExpandDescription = hasDescription && descriptionHtml.length > 360;
	const visibleBigNumbers =
		isPosProduct && !showAllFeatures ? bigNumbers.slice(0, 2) : bigNumbers;
	const hasDiscount =
		Boolean(product.Price) &&
		Boolean(product.SpecialPrice) &&
		product.Price > product.SpecialPrice;
	const discountPercent = hasDiscount
		? Math.round(((product.Price - product.SpecialPrice) / product.Price) * 100)
		: 0;
	const productHref = `/produto/${product.URLKey}`;

	const handleCardNavigate = () => {
		router.push(productHref);
	};

	const handleCardClick: MouseEventHandler<HTMLElement> = (event) => {
		const target = event.target as HTMLElement;
		if (target.closest("button, a, input, textarea, select, label, [role='button']")) {
			return;
		}

		handleCardNavigate();
	};

	return (
		<article
			role="link"
			tabIndex={0}
			onClick={handleCardClick}
			onKeyDown={(event) => {
				if (event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					handleCardNavigate();
				}
			}}
			className="group relative col h-full min-h-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
		>
			<div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-orange-400 to-violet-500 opacity-80" />

			<div className="col h-full gap-4">
				{hasDiscount && (
					<div className="flex justify-end">
						<div className="rounded-full border border-red-200 bg-red-100 px-3 py-1 font-bold text-red-600 text-sm leading-none">
							Até {discountPercent}% OFF
						</div>
					</div>
				)}

				<div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
					<AspectRatio ratio={16 / 9}>
						{product.SmallImageUrl ? (
							<Image
								src={product.SmallImageUrl}
								fill
								loading="lazy"
								alt={product.Name}
								sizes="(min-width: 1280px) 20vw, (min-width: 768px) 40vw, 100vw"
								className="object-cover transition-transform duration-500 group-hover:scale-105"
							/>
						) : (
							<Skeleton className="absolute size-full" />
						)}
					</AspectRatio>
				</div>

				<div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-center">
					<h3 className="font-bold text-lg text-slate-900 leading-tight">
						{product.Name}
					</h3>
				</div>

				<div className="mt-1 flex flex-col border-t border-slate-200 pt-4">
					<p className="mb-3 font-semibold text-slate-900">O que você encontra:</p>
					{hasBigNumbers ? (
						<>
							<ul className="col gap-2">
								{visibleBigNumbers.map((feature) => (
								<li
									key={feature}
									className="flex items-start gap-2 text-sm text-slate-700 leading-snug"
								>
									<span className="mt-0.5 text-green-600">■</span>
									<span>{feature}</span>
								</li>
								))}
							</ul>
							{isPosProduct && bigNumbers.length > 2 && (
								<button
									type="button"
									onClick={() => setShowAllFeatures((prev) => !prev)}
									className="-ml-1 mt-2 inline-flex min-h-9 items-center rounded-md px-1 py-1 self-start font-semibold text-course-pos-primary text-sm hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-course-pos-primary/40"
								>
									{showAllFeatures ? "Ver menos" : "Ver mais"}
								</button>
							)}
						</>
					) : hasDescription ? (
						<>
							<Description
								description={descriptionHtml}
								className={
									showFullDescription
										? "text-sm text-slate-700 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5"
										: "line-clamp-8 text-sm text-slate-700 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5"
								}
							/>
							{canExpandDescription && (
								<button
									type="button"
									onClick={() => setShowFullDescription((prev) => !prev)}
									className="-ml-1 mt-3 inline-flex min-h-9 items-center rounded-md px-1 py-1 self-start font-semibold text-red-600 text-sm hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
								>
									{showFullDescription ? "Ver menos" : "Ver mais"}
								</button>
							)}
						</>
					) : (
						<p className="text-sm text-slate-700 leading-relaxed">
							Conteudo completo para apoiar sua jornada de aprovacao.
						</p>
					)}
				</div>

				<div className="col gap-4 pt-2">
					<div className="col gap-2 border-t border-gray-200 pt-4">
						{product.SpecialPrice && product.Price ? (
							<>
								<p className="text-sm text-slate-500 line-through">
									{priceBr(product.Price)}
								</p>
								<p className="text-xl font-semibold text-slate-700">
									12x de {" "}
									<span className="font-bold text-red-600">
										{priceBr(product.SpecialPrice / 12)}
									</span>
								</p>
								<p className="text-lg font-semibold text-slate-900">
									{priceBr(product.SpecialPrice)}
								</p>
							</>
						) : (
							<p className="text-xl font-bold text-slate-900">
								{priceBr(product.Price)}
							</p>
						)}
					</div>

					<button
						type="button"
						onClick={() => handleAddToCart({ URLKey: product.URLKey })}
						disabled={isPending}
						className={cn(
							"w-full rounded-lg px-4 py-3 font-bold text-white transition-all duration-300 hover:brightness-110 disabled:opacity-50",
							buttonColor,
						)}
					>
						{isPending ? "Adicionando..." : "Garantir Matricula"}
					</button>
					<Link
						href={productHref}
						className={cn(
							"block w-full rounded-lg border-2 bg-white px-4 py-2 text-center font-bold transition-colors duration-300 hover:bg-slate-100",
							isPosProduct
								? "border-course-pos-primary text-course-pos-primary"
								: "border-slate-300 text-slate-900",
						)}
					>
						Saiba Mais
					</Link>
				</div>
			</div>
		</article>
	);
};

export { ProductCardShowcaseLayout };
