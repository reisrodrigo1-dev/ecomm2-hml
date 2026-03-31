"use client";
import Link from "next/link";
import { useState } from "react";
import { Sku } from "@/components/SKU/sku";
import { useAddCartItem } from "@/hooks/mutation/handle-add-to-cart";
import { parseAttributes, priceBr } from "@/lib/utils";

// Função para extrair data de início da descrição
const extractStartDate = (description: string): string | null => {
	const match = description.match(/INÍCIO\s+(\d{1,2}\/\d{1,2})/i);
	return match ? match[1] : null;
};

// Função para limpar HTML mantendo formatação e estilos
const cleanHTMLFormatting = (html: string): string => {
	// Remove apenas atributos desnecessários, mantém a estrutura e estilos
	const cleaned = html
		// Remove atributos XML
		.replace(/xml:lang="[^"]*"/gi, "")
		.replace(/lang="[^"]*"/gi, "")
		// Remove classes genéricas do Word mas mantém style
		.replace(/class="[^"]*SCXW[^"]*"/gi, "")
		.replace(/class="OutlineElement[^"]*"/gi, "")
		.replace(/class="Paragraph[^"]*"/gi, "")
		.replace(/class="TextRun[^"]*"/gi, "")
		.replace(/class="NormalTextRun[^"]*"/gi, "")
		.replace(/class="LineBreakDiv[^"]*"/gi, "")
		// Remove espaços em branco extremos
		.replace(/^\s+|\s+$/g, "")
		// Remove múltiplos espaços em branco
		.replace(/\s{2,}/g, " ");
	return cleaned;
};

interface ProductSelectorProps {
	products46: any[];
	products47: any[];
}

// Categorias disponíveis - fácil adicionar/remover
const EXAM_CATEGORIES = [
	{ id: "46", name: "Exame 46" },
	{ id: "47", name: "Exame 47" },
];

interface ProductCardProps {
	product: any;
}

const ProductCard = ({ product }: ProductCardProps) => {
	const { mutate: handleAddToCart, isPending } = useAddCartItem();

	return (
		<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300">
			<div className="col gap-4">
				{/* Desconto */}
				{product.SpecialPrice && product.Price && (
					<div className="flex justify-between items-start">
						<h3 className="font-bold text-lg text-slate-900">{product.Name}</h3>
						<div className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold">
							{Math.round(
								((product.Price - product.SpecialPrice) / product.Price) * 100,
							)}
							%
						</div>
					</div>
				)}

				{!product.SpecialPrice && (
					<h3 className="font-bold text-lg text-slate-900">{product.Name}</h3>
				)}

				{/* Data de Início - Badge Destacado */}
				{product.Description &&
					(() => {
						const startDate = extractStartDate(product.Description);
						return startDate ? (
							<div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 text-center">
								<p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">
									Início
								</p>
								<p className="text-sm font-bold text-blue-700">{startDate}</p>
							</div>
						) : null;
					})()}

				{/* Descrição */}
				{product.Description && (
					<div
						className="text-sm text-slate-700 leading-relaxed"
						dangerouslySetInnerHTML={{
							__html: cleanHTMLFormatting(product.Description),
						}}
					/>
				)}

				{/* Atributos/O que você encontra */}
				{product.ProductEcommerceAttributes &&
					(() => {
						const parsedAttributes = parseAttributes(
							product.ProductEcommerceAttributes as string,
						);
						return parsedAttributes.length > 0 ? (
							<div className="mt-6 pt-6 border-t border-gray-200">
								<p className="font-semibold text-slate-900 mb-4">
									O que você encontra:
								</p>
								<div className="grid grid-cols-2 gap-x-6 gap-y-8 divide-x divide-gray-200">
									{parsedAttributes.map((attr: any, idx: number) => (
										<div
											key={idx}
											className="text-center"
										>
											<div className="text-red-600 font-bold text-xl mb-2">
												{attr.title}
											</div>
											<div className="text-xs text-slate-600 uppercase font-semibold leading-tight">
												{attr.value}
											</div>
										</div>
									))}
								</div>
							</div>
						) : null;
					})()}

				{/* Preço */}
				<div className="col gap-2 mt-4 pt-4 border-t border-gray-200">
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
					className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 w-full mt-4 disabled:opacity-50"
				>
					{isPending ? "Adicionando..." : "Garantir Matrícula"}
				</button>
				<Link
					href={`/produto/${product.URLKey}`}
					className="bg-white hover:bg-slate-100 text-slate-900 font-bold py-2 px-4 rounded-lg transition-colors duration-300 w-full border-2 border-slate-300 block text-center"
				>
					Saiba Mais
				</Link>
			</div>
		</div>
	);
};

const ProductSelector = ({ products46, products47 }: ProductSelectorProps) => {
	// Mapear produtos para cada categoria
	const categoryProducts: Record<string, any[]> = {
		"46": products46,
		"47": products47,
	};

	console.log("=== PRODUTOS 46 DETALHADOS ===", products46);
	console.log("=== PRODUTOS 47 DETALHADOS ===", products47);

	// Verificar quais categorias têm cronogramas
	const categoriesWithCronogramas = EXAM_CATEGORIES.filter((cat) =>
		categoryProducts[cat.id]?.some((p) =>
			p.Name.toLowerCase().includes("cronograma"),
		),
	);
	const hasCronogramas = categoriesWithCronogramas.length > 0;

	const [selectedExam, setSelectedExam] = useState<string>(
		categoriesWithCronogramas.length > 0
			? categoriesWithCronogramas[0].id
			: EXAM_CATEGORIES[0].id,
	);
	const [selectedModality, setSelectedModality] = useState<
		"online" | "presencial"
	>("online");

	// Função para filtrar cronogramas de uma categoria
	const getCronogramaProducts = (categoryId: string) => {
		return categoryProducts[categoryId].filter((product) =>
			product.Name.toLowerCase().includes("cronograma"),
		);
	};

	// Separar online e presencial e ordenar por tempo (menor primeiro)
	const createSortedProducts = (products: any[]) => {
		const online = products
			.filter((product) => product.Name.toLowerCase().includes("online"))
			.sort((a, b) => {
				const aMatch = a.Name.match(/(\d+)/);
				const bMatch = b.Name.match(/(\d+)/);
				const aNum = aMatch ? parseInt(aMatch[1]) : 999;
				const bNum = bMatch ? parseInt(bMatch[1]) : 999;
				return aNum - bNum;
			});

		const presencial = products
			.filter((product) => product.Name.toLowerCase().includes("presencial"))
			.sort((a, b) => {
				const aMatch = a.Name.match(/(\d+)/);
				const bMatch = b.Name.match(/(\d+)/);
				const aNum = aMatch ? parseInt(aMatch[1]) : 999;
				const bNum = bMatch ? parseInt(bMatch[1]) : 999;
				return aNum - bNum;
			});

		return [...online, ...presencial];
	};

	let displayedProducts = [];

	if (hasCronogramas) {
		// Modo com cronogramas - pega cronogramas da categoria selecionada
		const cronogramaProducts = getCronogramaProducts(selectedExam);
		const sortedByModality = createSortedProducts(cronogramaProducts);
		// Filtrar pela modalidade selecionada
		displayedProducts = sortedByModality.filter((p) =>
			p.Name.toLowerCase().includes(selectedModality),
		);
	} else {
		// Modo sem cronogramas - mostrar por modalidade
		const currentProducts = categoryProducts[selectedExam];
		const filtered = currentProducts.filter((p) =>
			p.Name.toLowerCase().includes(selectedModality),
		);
		displayedProducts = filtered.sort((a, b) => {
			const aMatch = a.Name.match(/(\d+)/);
			const bMatch = b.Name.match(/(\d+)/);
			const aNum = aMatch ? parseInt(aMatch[1]) : 999;
			const bNum = bMatch ? parseInt(bMatch[1]) : 999;
			return aNum - bNum;
		});
	}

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

			{/* Destaques/Estatísticas */}
			<div className="bg-white rounded-2xl p-8 border border-slate-200">
				<h3 className="text-xl font-bold text-slate-900 mb-6 text-center">
					Quando o assunto é OAB, o MeuCurso é referência
				</h3>
				<div className="grid grid-cols-2 md:grid-cols-5 gap-8">
					<div className="text-center">
						<div className="text-4xl font-bold text-red-600 mb-2">+85.000</div>
						<div className="text-sm text-slate-600">APROVADOS NA OAB</div>
					</div>
					<div className="text-center">
						<div className="text-4xl font-bold text-red-600 mb-2">+7</div>
						<div className="text-sm text-slate-600">ANOS PREPARANDO</div>
					</div>
					<div className="text-center">
						<div className="text-4xl font-bold text-red-600 mb-2">+180 Mil</div>
						<div className="text-sm text-slate-600">ALUNOS IMPACTADOS</div>
					</div>
					<div className="text-center">
						<div className="text-4xl font-bold text-red-600 mb-2">+50</div>
						<div className="text-sm text-slate-600">
							PROFESSORES ESPECIALISTAS
						</div>
					</div>
					<div className="text-center">
						<div className="text-4xl font-bold text-red-600 mb-2">83%</div>
						<div className="text-sm text-slate-600">TAXA DE APROVAÇÃO</div>
					</div>
				</div>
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
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
				{displayedProducts.length === 0 ? (
					<div className="col-span-full text-center py-12">
						<p className="text-lg text-slate-600 font-semibold">
							{hasCronogramas
								? "Nenhum produto disponível"
								: "Produtos em breve"}
						</p>
					</div>
				) : (
					displayedProducts.map((product) => (
						<ProductCard
							key={product.ProductId}
							product={product}
						/>
					))
				)}
			</div>

			{/* CTA Section */}
			<div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-4">
				<p className="text-base text-slate-700 leading-relaxed">
					Sua aprovação começa com um bom plano. Organize seus estudos com
					antecedência e chegue ao dia da prova da 1ª fase com a certeza de quem
					fez a melhor escolha! Junte-se a mais de 550 mil aprovados que
					confiaram na metodologia do MeuCurso e conquiste a sua tão sonhada
					carteira da OAB.
				</p>
				<div className="flex justify-center gap-1 text-2xl">⭐⭐⭐⭐⭐</div>
				<p className="text-sm text-slate-600">
					Mais de 550 mil aprovados comprovam: a metodologia MeuCurso funciona.
				</p>
			</div>
		</div>
	);
};

export { ProductSelector, type ProductSelectorProps };
