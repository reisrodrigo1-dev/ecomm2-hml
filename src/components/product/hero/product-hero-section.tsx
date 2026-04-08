import Image from "next/image";
import Link from "next/link";
import { BreadcrumbsProduct } from "@/components/breadcrumbs/breadcrumbs-product";
import { categoryCourseUrl, categoryTitle } from "@/constants/categories-data";
import { FrontendType } from "@/constants/categories-data";
import { colorMap } from "@/constants/products-data";
import { Button } from "@/components/ui/button";
import { cn, parseAttributes } from "@/lib/utils";

interface ProductHeroSectionProps {
	product: Pick<
		Product,
		| "Name"
		| "MetaDescription"
		| "ApiEcommerceFrontEndTypes"
		| "ProductEcommerceAttributes"
		| "CourseCoordinatorUrl"
		| "CoordinatorName"
	>;
}

const fallbackHighlights = [
	"Aulas atualizadas com foco em aprovação",
	"Método prático para acelerar seu desempenho",
	"Suporte ao aluno durante a jornada",
];

const ProductHeroSection = ({ product }: ProductHeroSectionProps) => {
	const colorConfig =
		colorMap[product.ApiEcommerceFrontEndTypes as keyof typeof colorMap] ||
		colorMap[0];

	const heroGradient = colorConfig?.gradient || "gradient-oab";

	const productCategory =
		categoryTitle[product.ApiEcommerceFrontEndTypes as keyof typeof categoryTitle] ||
		"MeuCurso";

	const categoryUrl =
		categoryCourseUrl[
			product.ApiEcommerceFrontEndTypes as keyof typeof categoryCourseUrl
		] || "/";

	const highlights = parseAttributes(
		product.ProductEcommerceAttributes as string,
	).slice(0, 6);

	const description =
		product.MetaDescription ||
		"Conteúdo completo, estratégia de estudo e acompanhamento para você evoluir com segurança.";

	const displayHighlights = highlights.length
		? highlights
		: fallbackHighlights.map((item) => ({ title: item, value: "" }));

	const isPosProduct =
		product.ApiEcommerceFrontEndTypes === FrontendType.POS ||
		product.ApiEcommerceFrontEndTypes === FrontendType.NEW_POS;

	const primaryButtonColor = isPosProduct
		? "bg-course-pos-gradient-secondary"
		: colorConfig?.color || "bg-course-oab-primary";

	const hasCoordinatorPhoto = Boolean(product.CourseCoordinatorUrl);
	const showCoordinatorPhoto = isPosProduct && hasCoordinatorPhoto;

	return (
		<section className="w-full animate-in fade-in slide-in-from-top-2 px-3 pt-0 pb-4 duration-500 sm:px-0 sm:pt-1 sm:pb-6">
			<div
				className={cn(
					"relative overflow-hidden rounded-3xl border border-white/15 p-4 shadow-[0_30px_80px_-45px_rgba(10,10,10,0.95)] sm:p-6",
					heroGradient,
				)}
			>
				<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_20%,rgba(255,255,255,0.16),transparent_42%)]" />
				<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_78%,rgba(255,255,255,0.11),transparent_40%)]" />
				<div
					className={cn(
						"relative z-10 gap-4 text-white",
						showCoordinatorPhoto
							? "grid items-start lg:grid-cols-[minmax(0,1fr)_clamp(300px,34vw,500px)] lg:gap-7"
							: "col",
					)}
				>
					<div className="col gap-4 animate-in fade-in slide-in-from-left-2 duration-700 [animation-delay:120ms]">
					<div className="text-slate-200 [&_a]:text-slate-200 [&_a]:hover:text-white [&_li]:text-slate-200/90">
						<BreadcrumbsProduct
							urlkey={categoryUrl}
							cateogoryTitle={productCategory}
							productName={product.Name}
						/>
					</div>

					<p className="w-max rounded-full border border-white/40 bg-white/10 px-3 py-1 font-semibold text-white text-xs uppercase tracking-wide">
						{productCategory}
					</p>

					<div className="col gap-3">
						<h2 className="max-w-4xl font-semibold text-3xl leading-tight sm:text-4xl lg:text-5xl">
							{product.Name}
						</h2>
						<p className="max-w-2xl text-slate-100 text-base leading-relaxed sm:text-lg">
							{description}
						</p>
					</div>

					<div
						className={cn(
							"grid gap-2",
							showCoordinatorPhoto
								? "sm:[grid-template-columns:repeat(2,minmax(0,280px))] sm:justify-start sm:gap-x-3"
								: "sm:[grid-template-columns:repeat(2,minmax(0,280px))] sm:justify-start sm:gap-x-3 lg:[grid-template-columns:repeat(3,minmax(0,280px))]",
						)}
					>
						{displayHighlights.map((item, index) => (
							<div
								key={`${item.title}-${item.value}`}
								className={cn(
									"w-full rounded-xl border bg-black/30 px-3 py-2.5 leading-tight backdrop-blur-[1px]",
									index === displayHighlights.length - 1
										? "border-white/35 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_8px_20px_-14px_rgba(255,255,255,0.35)]"
										: "border-white/20",
								)}
							>
								<span className="block break-words font-extrabold text-xl text-white sm:text-2xl">
									{item.title}
								</span>
								{item.value && (
									<p className="text-[11px] text-slate-100/90 uppercase tracking-wide sm:text-xs">
										{item.value}
									</p>
								)}
							</div>
						))}
					</div>

					<div className="flex flex-wrap items-center gap-4 pt-2">
						<Button
							asChild
							size="lg"
							className={cn(
								"h-12 rounded-lg px-9 font-semibold text-base text-white shadow-[0_14px_30px_-18px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:-translate-y-0.5 hover:brightness-110",
								primaryButtonColor,
							)}
						>
							<Link href="#comprar-agora">MATRICULE-SE AGORA</Link>
						</Button>
						<Link
							href="#detalhes-curso"
							className="inline-flex items-center gap-1 font-semibold text-sm text-white underline underline-offset-4 transition-colors hover:text-slate-200"
						>
							Ver detalhes <span aria-hidden>{">"}</span>
						</Link>
					</div>
					</div>

					{showCoordinatorPhoto && (
						<div className="relative mx-auto w-full max-w-[24rem] animate-in fade-in slide-in-from-right-3 duration-700 [animation-delay:220ms] lg:mx-0 lg:-mr-6 lg:-mb-6 lg:max-w-none lg:self-end">
							<div className="pointer-events-none absolute inset-x-[8%] bottom-[8%] h-[30%] rounded-full bg-black/25 blur-2xl" />
							<div className="relative aspect-[4/5] w-full">
								<Image
									src={product.CourseCoordinatorUrl as string}
									alt={
										product.CoordinatorName
											? `Coordenador(a) ${product.CoordinatorName}`
											: `Coordenador(a) do curso ${product.Name}`
									}
									fill
									className="object-contain object-right-bottom"
									sizes="(min-width: 1024px) 34vw, 82vw"
								/>
							</div>
						</div>
					)}
				</div>
			</div>
		</section>
	);
};

export { ProductHeroSection };
