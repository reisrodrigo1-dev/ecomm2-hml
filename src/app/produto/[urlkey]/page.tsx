import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cache } from "react";
import { AccordionMarkdown } from "@/components/accordion/accordion-markdown";
import { ButtonLead } from "@/components/buttons/button-lead";
import { CourseAttributes } from "@/components/pages/attributes/course-attributes";
import { ProductAbout } from "@/components/product/about/product-about";
import { ProductCardFloating } from "@/components/product/card/product-card-floating";
import { ProductHeader } from "@/components/product/header/product-header";
import { ProductPmgOptions } from "@/components/product/pmg-options/product-pmg-options";
import { RecomendationCard } from "@/components/recomendation/recomendation-card";
import { GtmTrigger } from "@/components/special/gtm-trigger";
import { TeacherCarousel } from "@/components/teacher/teacher-carousel";
import { FrontendType } from "@/constants/categories-data";
import { productsInfo } from "@/constants/common/commom-products-data";
import { recommendedCards } from "@/constants/oab2/oab2-data";
import { isPmg } from "@/lib/utils";
import { getSingleProductBySlug } from "@/services/service-products";

const getProduct = cache(
	async ({ urlkey }: { urlkey: string }) =>
		await getSingleProductBySlug(urlkey),
);

export async function generateMetadata({
	params,
}: {
	params: Promise<{ categoryName: string; urlkey: string }>;
}): Promise<Metadata> {
	const { urlkey } = await params;

	const { data: product, ok } = await getProduct({ urlkey });

	if (!ok) throw redirect("/");

	return {
		title: product.MetaTitle ?? product.Name,
		description: product.MetaDescription ?? product.Name,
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

	const coordinator = product.CoordinatorName?.split(" ") || [];

	const formattedTeachers = product.Teachers.map((item) => {
		if (!coordinator.length) return item;

		const isCoordinator = coordinator.every((name) =>
			item.Name.toLowerCase().includes(name.toLowerCase()),
		);

		if (isCoordinator) return { ...item, IsCoordinator: true };

		return item;
	}).sort((a, b) => (b.IsCoordinator ? 1 : 0) - (a.IsCoordinator ? 1 : 0));

	const pmg = isPmg(product);

	return (
		<div className="col w-full items-center">
			<ProductHeader items={product} />
			<div className="col contain gap-20 p-10 px-4 md:flex-row-reverse md:gap-0 md:px-20">
				<div className="flex flex-1 justify-center pl-3">
					<ProductCardFloating product={product} />
				</div>
				<div className="col w-auto gap-5">
					{pmg && (
						<p className="text-start text-muted-foreground text-xs">
							* A porcentagem de desconto poderá variar conforme a modalidade de
							curso selecionado no momento da escolha.
						</p>
					)}
					<section className="col center justify-start gap-10 md:items-start">
						<CourseAttributes attributes={product.ProductEcommerceAttributes} />
						{pmg && <ProductPmgOptions children={product.Children} />}
						<ProductAbout description={product.ShortDescription} />
						{product.DescriptionFileUrl && (
							<ButtonLead
								item={product}
								captureLead={product.ProductLeadCapture?.Active}
							/>
						)}
					</section>
					{product.ApiEcommerceFrontEndTypes === FrontendType.OAB_2 && (
						<section>
							<div className="col h-full justify-between gap-5 pb-10 sm:flex-row">
								{recommendedCards.map((item) => (
									<RecomendationCard
										key={item.id}
										{...item}
									/>
								))}
							</div>
						</section>
					)}
					<section className="w-auto">
						{product.Teachers.length > 0 && (
							<div className="col py-10">
								<p className="font-medium text-2xl">
									Conheça nosso time de professores
								</p>
								<TeacherCarousel
									ApiEcommerceFrontEndTypes={product.ApiEcommerceFrontEndTypes}
									teachers={formattedTeachers}
								/>
							</div>
						)}
					</section>
					<section className="mt-10 w-auto">
						<AccordionMarkdown
							backgroundColor="background"
							items={
								productsInfo[product.ApiEcommerceFrontEndTypes as FrontendType]
							}
						/>
					</section>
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
