"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEventHandler } from "react";
import { Sku } from "@/components/SKU/sku";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { Description } from "@/components/description/description";
import { useAddCartItem } from "@/hooks/mutation/handle-add-to-cart";
import { parseAttributes, priceBr } from "@/lib/utils";

// Função para extrair data de início da descrição
const extractStartDate = (description: string): string | null => {
	const match = description.match(/INÍCIO\s+(\d{1,2}\/\d{1,2})/i);
	return match ? match[1] : null;
};

interface ProductSelectorProps {
	products46: any[];
	products47: any[];
	products48: any[];
	productsAnnual: any[];
}

// Categorias disponíveis - fácil adicionar/remover
const EXAM_CATEGORIES = [
	{ id: "46", name: "Exame 46" },
	{ id: "47", name: "Exame 47" },
	{ id: "48", name: "Exame 48" },
	{ id: "anual", name: "Assinatura" },
];

const PMG_GROUP_ID = 3;

const normalizeText = (value?: string) =>
	(value ?? "")
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "");

const hasCronograma = (value?: string) =>
	normalizeText(value).includes("cronograma");

const isValidExamNumber = (value?: string) => {
	const numericValue = Number(value);
	return Number.isInteger(numericValue) && numericValue >= 40 && numericValue <= 99;
};

const extractExamNumbersFromName = (name?: string): string[] => {
	const normalized = normalizeText(name);
	const numbers = new Set<string>();

	const examMatches = [
		...normalized.matchAll(
			/exame(?:s)?\s*(\d{1,3}(?:\s*(?:,|e|\/|-)\s*\d{1,3})*)/g,
		),
	];

	for (const match of examMatches) {
		const values = match[1]?.match(/\d{1,3}/g) ?? [];
		for (const value of values) {
			if (isValidExamNumber(value)) {
				numbers.add(value);
			}
		}
	}

	const oabMatches = [...normalized.matchAll(/oab\s*(\d{2,3})\b/g)];
	for (const match of oabMatches) {
		if (isValidExamNumber(match[1])) numbers.add(match[1]);
	}

	// Captura casos comuns como "47o"/"47º" no nome do produto
	const genericMatches = [...normalized.matchAll(/\b(\d{2,3})(?:o)?\b/g)];
	for (const match of genericMatches) {
		if (isValidExamNumber(match[1])) {
			numbers.add(String(Number(match[1])));
		}
	}

	return [...numbers].sort((a, b) => Number(a) - Number(b));
};

const extractDaysFromName = (name?: string): string | null => {
	const normalized = normalizeText(name);
	const match = normalized.match(/(\d{1,3})\s*dias?/);
	return match?.[1] ?? null;
};

const getModalityFromName = (name?: string) =>
	normalizeText(name).includes("presencial") ? "Presencial" : "Online";

const stripHtml = (value?: string) =>
	(value ?? "")
		.replace(/<[^>]*>/g, " ")
		.replace(/\s+/g, " ")
		.trim();

const decodeBrokenEntities = (value?: string) =>
	(value ?? "")
		.replace(/&#\d+;/g, " ")
		.replace(/&nbsp;/gi, " ")
		.replace(/&amp;/gi, "&")
		.replace(/\s+/g, " ")
		.trim();

const normalizeDescriptionHtml = (value?: string) =>
	(value ?? "")
		.replace(/&amp;#(\d+);/g, "&#$1;")
		.replace(/&amp;nbsp;/gi, "&nbsp;");

const getPmgDisplayProducts = (product: any): any[] => {
	if (!product || !Array.isArray(product.Children) || product.Children.length === 0) {
		return [];
	}

	const isPmgProduct =
		product?.ProductGroupId === PMG_GROUP_ID ||
		product.Children.some((item: any) => item?.ProductGroupId === PMG_GROUP_ID);

	if (!isPmgProduct) {
		return [];
	}

	const nestedPmg = product.Children.find(
		(item: any) =>
			item?.ProductGroupId === PMG_GROUP_ID &&
			Array.isArray(item.Children) &&
			item.Children.length > 0,
	);

	const options = nestedPmg?.Children?.length
		? nestedPmg.Children
		: product.Children.filter((item: any) => item?.ProductGroupId !== PMG_GROUP_ID);

	return options
		.map((item: any) => ({
			...product,
			Name: item.Name ?? product.Name,
			Price: item.Price ?? product.Price,
			SpecialPrice: item.SpecialPrice ?? product.SpecialPrice,
			Description: item.Description ?? product.Description,
			ShortDescription: item.ShortDescription ?? product.ShortDescription,
			SKU: item.ProductChildSku ?? item.SKU ?? product.SKU,
			ProductId:
				item.ProductId ??
				`${product.ProductId}-${item.ProductChildSku ?? item.SKU ?? item.Name}`,
		}));
};

interface ProductCardProps {
	product: any;
	selectedExam: string;
}

const ProductCard = ({ product, selectedExam }: ProductCardProps) => {
	const router = useRouter();
	const { mutate: handleAddToCart, isPending } = useAddCartItem();
	const [showAllFeatures, setShowAllFeatures] = useState(false);
	const productHref = `/produto/${product.URLKey}`;
	const extractedExamNumbers = extractExamNumbersFromName(product?.Name);
	const examNumbers = Array.from(
		new Set([
			selectedExam,
			...extractedExamNumbers.filter((exam) => exam !== selectedExam),
		]),
	);
	const days = extractDaysFromName(product?.Name);
	const modality = getModalityFromName(product?.Name);
	const modalityTag = modality;
	const parsedAttributes = parseAttributes(
		product.ProductEcommerceAttributes as string,
	);
	const fallbackText =
		stripHtml(product.ShortDescription) ||
		stripHtml(product.Description) ||
		"Plano completo para potencializar sua preparação.";
	const descriptionHtml = normalizeDescriptionHtml(
		product.ShortDescription || product.Description || `<p>${fallbackText}</p>`,
	);

	const isRunningText = parsedAttributes.length === 0;

	const featureBullets = parsedAttributes
		.map((attr: any) => [attr.title, attr.value].filter(Boolean).join(" - "))
		.map((item) => decodeBrokenEntities(item))
		.filter(Boolean);

	const visibleFeatureBullets = showAllFeatures
		? featureBullets
		: featureBullets.slice(0, 5);

	const hasMoreFeatures = isRunningText
		? fallbackText.length > 320
		: featureBullets.length > 5;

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
				<div className="flex justify-end">
					{product.SpecialPrice && product.Price && (
						<div className="rounded-full border border-red-200 bg-red-100 px-3 py-1 font-bold text-red-600 text-sm">
							{Math.round(
								((product.Price - product.SpecialPrice) / product.Price) * 100,
							)}
							%
						</div>
					)}
				</div>

				<div className="rounded-3xl gradient-oab px-4 py-5 text-white sm:px-5 sm:py-6">
					<div className="flex items-start justify-between gap-3">
						<div className="flex flex-wrap items-center gap-2">
							<span className="font-semibold text-3xl leading-none">1ª Fase OAB</span>
						</div>
						{days && (
							<div className="flex flex-col items-end leading-none">
								<span className="mb-1 font-medium text-[11px] uppercase tracking-wide">
									cronograma
								</span>
								<p className="font-bold text-5xl leading-none">
									{days}
									<span className="ml-1 font-semibold text-2xl">dias</span>
								</p>
							</div>
						)}
					</div>
					<div className="mt-3 flex flex-wrap gap-2">
						<span className="rounded-xl bg-white/95 px-3 py-1 font-bold text-violet-700 text-lg leading-none">
							Exame {examNumbers[0] ?? selectedExam}
						</span>
						<span className="rounded-xl bg-white/95 px-3 py-1 font-bold text-violet-700 text-lg leading-none">
							{modalityTag}
						</span>
					</div>
				</div>

				<div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-center">
					<p className="font-semibold text-[11px] text-slate-500 uppercase tracking-[0.2em]">
						Plano
					</p>
					<h3 className="mt-2 font-bold text-lg text-slate-900 leading-tight">
						{product.Name}
					</h3>
				</div>

				{/* Data de Início */}
				{product.Description &&
					(() => {
						const startDate = extractStartDate(product.Description);
						return startDate ? (
							<div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-center">
								<p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">
									Início
								</p>
								<p className="text-sm font-bold text-blue-700">{startDate}</p>
							</div>
						) : null;
					})()}

				<div className="mt-1 flex min-h-64 flex-col border-t border-slate-200 pt-4">
					<p className="mb-3 font-semibold text-slate-900">O que você encontra:</p>
					{isRunningText ? (
						<Description
							description={descriptionHtml}
							className={
								showAllFeatures
									? "text-sm text-slate-700 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5"
									: "line-clamp-8 text-sm text-slate-700 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5"
							}
						/>
					) : (
						<ul className="col min-h-40 gap-2">
							{visibleFeatureBullets.map((feature, idx) => (
								<li
									key={`${feature}-${idx}`}
									className="flex items-start gap-2 text-sm text-slate-700 leading-snug"
								>
									<span className="mt-0.5 text-green-600">■</span>
									<span>{feature}</span>
								</li>
							))}
						</ul>
					)}
					{hasMoreFeatures && (
						<button
							type="button"
							onClick={() => setShowAllFeatures((prev) => !prev)}
							className="-ml-1 mt-3 inline-flex min-h-9 items-center rounded-md px-1 py-1 font-semibold text-red-600 text-sm hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
						>
							{showAllFeatures ? "Ver menos" : "Ver mais"}
						</button>
					)}
				</div>

				<div className="mt-auto col gap-4 pt-2">
					{/* Preço */}
					<div className="col gap-2 border-t border-gray-200 pt-4">
						{product.SpecialPrice && product.Price ? (
							<>
								<p className="text-sm text-slate-500 line-through">
									{priceBr(product.Price)}
								</p>
								<p className="text-xl font-semibold text-slate-700">
									12x de{" "}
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

					{/* Botão */}
					<button
						type="button"
						onClick={() => handleAddToCart({ URLKey: product.URLKey })}
						disabled={isPending}
						className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 w-full disabled:opacity-50"
					>
						{isPending ? "Adicionando..." : "Garantir Matrícula"}
					</button>
					<Link
						href={productHref}
						className="bg-white hover:bg-slate-100 text-slate-900 font-bold py-2 px-4 rounded-lg transition-colors duration-300 w-full border-2 border-slate-300 block text-center"
					>
						Saiba Mais
					</Link>
				</div>
			</div>
		</article>
	);
};

const ProductSelector = ({
	products46,
	products47,
	products48,
	productsAnnual,
}: ProductSelectorProps) => {
	// Mapear produtos para cada categoria
	const categoryProducts: Record<string, any[]> = {
		"46": products46,
		"47": products47,
		"48": products48,
		anual: productsAnnual,
	};

	const [selectedExam, setSelectedExam] = useState<string>(
		EXAM_CATEGORIES[0].id,
	);
	const [selectedModality, setSelectedModality] = useState<
		"online" | "presencial"
	>("online");

	// Expande PMG em opções e mantém produtos comuns
	const getCategoryDisplayProducts = (categoryId: string) => {
		const products = categoryProducts[categoryId] ?? [];

		return products.flatMap((product) => {
			const pmgOptions = getPmgDisplayProducts(product);

			if (pmgOptions.length === 0) return [product];

			const shouldExpandPmg =
				hasCronograma(product?.Name) ||
				pmgOptions.some((option) => hasCronograma(option?.Name));

			if (shouldExpandPmg) return pmgOptions;

			return [product];
		});
	};

	// Separar online e presencial e ordenar por tempo (menor primeiro)
	const createSortedProducts = (products: any[]) => {
		const sortByDuration = (a: any, b: any) => {
			const aIsCronograma = hasCronograma(a?.Name);
			const bIsCronograma = hasCronograma(b?.Name);

			if (aIsCronograma !== bIsCronograma) {
				return aIsCronograma ? -1 : 1;
			}

			const aMatch = a.Name.match(/(\d+)/);
			const bMatch = b.Name.match(/(\d+)/);
			const aNum = aMatch ? parseInt(aMatch[1]) : 999;
			const bNum = bMatch ? parseInt(bMatch[1]) : 999;
			return aNum - bNum;
		};

		const online = products
			.filter((product) => !normalizeText(product?.Name).includes("presencial"))
			.sort(sortByDuration);

		const presencial = products
			.filter((product) => normalizeText(product?.Name).includes("presencial"))
			.sort(sortByDuration);

		return {
			online,
			presencial,
		};
	};

	let displayedProducts = [];
	const currentProducts = getCategoryDisplayProducts(selectedExam);
	const sortedByModality = createSortedProducts(currentProducts);
	displayedProducts = sortedByModality[selectedModality] ?? [];

	return (
		<div className="col w-full gap-8 bg-slate-50 p-8 rounded-2xl">
			{/* Subtítulo e CTA */}
			<div className="text-center space-y-4 max-w-3xl mx-auto">
				<p className="text-base text-slate-700 leading-relaxed">
					Na plataforma exclusiva do MeuCurso, você estuda com cronogramas
					inteligentes, materiais atualizados, simulados no padrão FGV e o
					acompanhamento dos maiores especialistas em aprovação no Exame de
					Ordem do país.
				</p>
			</div>

			{/* Título de seleção */}
			<h3 className="text-2xl font-bold text-slate-900 text-center">
				Selecione o seu Exame e descubra o curso ideal para você:
			</h3>

			{/* Abas de categorias */}
			<div className="flex gap-4 justify-center flex-wrap">
				{EXAM_CATEGORIES.map((category) => (
					<button
						key={category.id}
						onClick={() => setSelectedExam(category.id)}
						className={`px-6 py-3 rounded-full font-semibold text-base transition-all duration-300 ${
							selectedExam === category.id
								? "bg-red-600 text-white"
								: "bg-white text-slate-900 border-2 border-gray-200 hover:border-red-600"
						}`}
					>
						{category.name}
					</button>
				))}
			</div>

			{/* Abas de modalidade */}
			<div className="flex gap-4 justify-center flex-wrap">
				<button
					onClick={() => setSelectedModality("online")}
					className={`px-6 py-3 rounded-full font-semibold text-base transition-all duration-300 ${
						selectedModality === "online"
							? "bg-red-600 text-white"
							: "bg-white text-slate-900 border-2 border-gray-200 hover:border-red-600"
					}`}
				>
					Online
				</button>
				<button
					onClick={() => setSelectedModality("presencial")}
					className={`px-6 py-3 rounded-full font-semibold text-base transition-all duration-300 ${
						selectedModality === "presencial"
							? "bg-red-600 text-white"
							: "bg-white text-slate-900 border-2 border-gray-200 hover:border-red-600"
					}`}
				>
					Presencial
				</button>
			</div>

			{/* Cards de produtos */}
			{displayedProducts.length === 0 ? (
				<div className="w-full text-center py-12">
					<p className="text-lg text-slate-600 font-semibold">
						Nenhum produto disponível
					</p>
				</div>
			) : displayedProducts.length <= 3 ? (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
					{displayedProducts.map((product) => (
						<ProductCard
							key={product.ProductId}
							product={product}
										selectedExam={selectedExam}
						/>
					))}
				</div>
			) : (
				<div className="w-full space-y-3">
					<div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-600">
						<span className="inline-block h-2 w-2 rounded-full bg-red-500" />
						<span>Deslize para ver mais cursos</span>
					</div>

					<Carousel
						opts={{
							align: "start",
							skipSnaps: true,
						}}
						className="w-full"
					>
						<div className="relative">
							<CarouselContent className="-ml-0">
								{displayedProducts.map((product) => (
									<CarouselItem
										key={product.ProductId}
										className="pl-0 md:basis-1/2 lg:basis-1/3"
									>
										<div className="px-3 py-1">
											<ProductCard
												product={product}
												selectedExam={selectedExam}
											/>
										</div>
									</CarouselItem>
								))}
							</CarouselContent>

							<div className="pointer-events-none absolute inset-y-0 left-0 hidden w-10 bg-gradient-to-r from-slate-50 to-transparent md:block" />
							<div className="pointer-events-none absolute inset-y-0 right-0 hidden w-10 bg-gradient-to-l from-slate-50 to-transparent md:block" />

							<CarouselPrevious className="-left-5 top-1/2 h-11 w-11 -translate-y-1/2 border-red-600 bg-red-600 text-white hover:bg-red-700 hover:text-white md:-left-6" />
							<CarouselNext className="-right-5 top-1/2 h-11 w-11 -translate-y-1/2 border-red-600 bg-red-600 text-white hover:bg-red-700 hover:text-white md:-right-6" />
						</div>
					</Carousel>
				</div>
			)}

		</div>
	);
};

export { ProductSelector, type ProductSelectorProps };
