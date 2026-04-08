import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cache } from "react";
import { FAQ } from "@/components/accordion/faq";
import { ButtonLead } from "@/components/buttons/button-lead";
import { Oab2PlanCard } from "@/components/oab2/oab2-plan-card";
import { ProductAbout } from "@/components/product/about/product-about";
import { ProductCardFloating } from "@/components/product/card/product-card-floating";
import { ProductHeroSection } from "@/components/product/hero/product-hero-section";
import { ProductPmgOptions } from "@/components/product/pmg-options/product-pmg-options";
import { GtmTrigger } from "@/components/special/gtm-trigger";
import { ProductExitIntentTrigger } from "@/components/special/product-exit-intent-trigger";
import { TeacherCarousel } from "@/components/teacher/teacher-carousel";
import { FrontendType } from "@/constants/categories-data";
import { productsInfo } from "@/constants/common/faq-data";
import { recommendedCards } from "@/constants/oab2/oab2-data";
import { cn, isPmg } from "@/lib/utils";
import { getSingleProductBySlug } from "@/services/service-products";

const getProduct = cache(
	async ({ urlkey }: { urlkey: string }) => {
		const decodedUrlKey = decodeURIComponent(urlkey).trim();
		const candidates = [decodedUrlKey, decodedUrlKey.toLowerCase()].filter(
			(value, index, array) => array.indexOf(value) === index,
		);

		for (const candidate of candidates) {
			const response = await getSingleProductBySlug(candidate);

			if (response.ok) return response;
		}

		return await getSingleProductBySlug(decodedUrlKey);
	},
);

export async function generateMetadata({
	params,
}: {
	params: Promise<{ categoryName: string; urlkey: string }>;
}): Promise<Metadata> {
	const { urlkey } = await params;

	const { data: product, ok } = await getProduct({ urlkey });

	if (!ok) throw redirect("/");

	const canonicalUrlKey = product.URLKey || urlkey.toLowerCase();

	const image =
		product.ProductImageDetailsUrl ||
		product.LargeImageUrl ||
		"/metadata/preview_ecommerce.png";

	const categoryKeywords = (product.Categories ?? [])
		.map((item) => item?.CategoryName)
		.filter(Boolean) as string[];

	const keywords = [
		"meucurso",
		"curso online",
		product.Name,
		...categoryKeywords,
	];

	return {
		title: product.MetaTitle ?? product.Name,
		description: product.MetaDescription ?? product.Name,
		keywords,
		alternates: {
			canonical: `/produto/${canonicalUrlKey}`,
		},
		openGraph: {
			title: product.MetaTitle ?? product.Name,
			description: product.MetaDescription ?? product.Name,
			type: "website",
			url: `/produto/${canonicalUrlKey}`,
			images: [{ url: image }],
		},
		twitter: {
			card: "summary_large_image",
			title: product.MetaTitle ?? product.Name,
			description: product.MetaDescription ?? product.Name,
			images: [image],
		},
	};
}

export default async function PageProduct({
	params,
}: {
	params: Promise<{ categoryName: string; urlkey: string }>;
}) {
	const { urlkey } = await params;

	const { data: product, ok } = await getProduct({ urlkey });

	if (!ok) return redirect("/");

	const productUrlKey = (product.URLKey || urlkey).toLowerCase();
	const isClubeIaProduct = productUrlKey === "clubeianaadvocacia";
	const pmg = isPmg(product);
	const isPosProduct =
		product.ApiEcommerceFrontEndTypes === FrontendType.POS ||
		product.ApiEcommerceFrontEndTypes === FrontendType.NEW_POS;
	const isModernDarkProduct = isPosProduct || isClubeIaProduct;

	return (
		<div
			className={cn(
				"col w-full items-center",
				isModernDarkProduct && "bg-course-pos-primary",
			)}
		>
			<ProductExitIntentTrigger />
			<div className="col contain w-full gap-8 px-4 pt-2 pb-8 sm:gap-10 sm:pt-3 sm:pb-10">
				<ProductHeroSection product={product} />

				<div className="grid w-full items-start gap-8 animate-in fade-in slide-in-from-bottom-3 duration-500 [animation-delay:120ms] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
					<div className="col w-full gap-6 lg:order-1">
					{pmg && (
						<p className={cn("text-start text-xs", isModernDarkProduct ? "text-slate-300" : "text-muted-foreground")}>
							* A porcentagem de desconto poderá variar conforme a modalidade de
							curso selecionado no momento da escolha.
						</p>
					)}
					<section
						id="detalhes-curso"
						className={cn(
							"col center justify-start gap-8 rounded-3xl p-4 animate-in fade-in slide-in-from-bottom-3 duration-500 [animation-delay:160ms] sm:p-6 md:items-start",
							isModernDarkProduct
								? "border border-slate-700/70 bg-slate-900/70 shadow-[0_20px_55px_-38px_rgba(0,0,0,0.9)]"
								: "border border-slate-200 bg-white shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)]",
						)}
					>
						{pmg && (
							<ProductPmgOptions product={product}>{product.Children}</ProductPmgOptions>
						)}
						<ProductAbout
							description={product.ShortDescription}
							darkMode={isModernDarkProduct}
						/>
						{product.DescriptionFileUrl && (
							<ButtonLead
								item={product}
								captureLead={product.ProductLeadCapture?.Active}
							/>
						)}
					</section>
					{product.ApiEcommerceFrontEndTypes === FrontendType.OAB_2 && (
						<section className="animate-in fade-in slide-in-from-bottom-3 rounded-3xl border border-slate-200 bg-white p-4 duration-500 [animation-delay:220ms] shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-6">
							<div className="col h-full gap-5 pb-2">
								<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
									Comparativo de planos
								</p>
								<h2 className="font-bold text-slate-900 text-xl leading-tight sm:text-2xl">
									Escolha o formato ideal para sua jornada na 2ª fase
								</h2>
								<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
									{recommendedCards.map((item) => (
										<Oab2PlanCard
											key={item.id}
											item={item}
										/>
									))}
								</div>
							</div>
						</section>
					)}
					<section
						className={cn(
							"w-auto rounded-3xl p-4 animate-in fade-in slide-in-from-bottom-3 duration-500 [animation-delay:260ms] sm:p-6",
							isModernDarkProduct
								? "border border-slate-700/70 bg-slate-900/70 shadow-[0_20px_55px_-38px_rgba(0,0,0,0.9)]"
								: "border border-slate-200 bg-white shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)]",
						)}
					>
						{product.Teachers.length > 0 && (
							<div className="col gap-4 py-2">
								<p className={cn("font-medium text-2xl", isModernDarkProduct ? "text-slate-100" : "text-slate-900")}>
									Com quem você terá aula
								</p>
								<TeacherCarousel
									ApiEcommerceFrontEndTypes={product.ApiEcommerceFrontEndTypes}
									data={{ ...product }}
								/>
							</div>
						)}
					</section>
					<section
						className={cn(
							"w-auto rounded-3xl p-4 animate-in fade-in slide-in-from-bottom-3 duration-500 [animation-delay:320ms] sm:p-6",
							isModernDarkProduct
								? "border border-slate-700/70 bg-slate-900/70 shadow-[0_20px_55px_-38px_rgba(0,0,0,0.9)]"
								: "border border-slate-200 bg-white shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)]",
						)}
					>
						<FAQ
							backgroundColor={isModernDarkProduct ? "bright" : "background"}
							items={
								productsInfo[product.ApiEcommerceFrontEndTypes as FrontendType]
							}
						/>
					</section>
					</div>

					<aside
						id="comprar-agora"
						className="animate-in fade-in slide-in-from-right-3 duration-700 [animation-delay:200ms] lg:order-2 lg:sticky lg:top-28 lg:self-start"
					>
						<div className="lg:pl-3">
							<ProductCardFloating
								product={product}
								darkMode={isModernDarkProduct}
							/>
						</div>
					</aside>
				</div>
			</div>

			<GtmTrigger
				event={{
					event: "view_item",
					ecommerce: {
						currency: "BRL",
						value: product.SpecialPrice,
						items: [
							{
								item_id: product.ProductId,
								item_name: product.Name,
								item_category: product.Categories,
								price: product.SpecialPrice,
								quantity: 1,
							},
						],
					},
				}}
			/>
		</div>
	);
}
