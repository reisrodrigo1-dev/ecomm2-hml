import { AccordionMarkdown } from "@/components/accordion/accordion-markdown";
import { Blog } from "@/components/blog/blog";
import { Button } from "@/components/ui/button";
import { DiscountCard } from "@/components/special/discount-card";
import { Fireworks } from "@/components/special/fireworks";
import { ProductsSection } from "@/components/special/products-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "2026 de Sucesso - Ofertas Especiais em Cursos Jurídicos",
	description:
		"Comece 2026 com sucesso! Aproveite ofertas especiais em cursos preparatórios para OAB, Pós-Graduação e Concursos Públicos. Oferta válida de 29/12 a 31/12!",
};

// Função para verificar se a oferta está ativa
function getPromoStatus() {
	const promoStart = new Date("2025-12-29T00:00:00");
	const promoEnd = new Date("2025-12-31T23:59:59");
	const now = new Date();

	const isActive = now >= promoStart && now <= promoEnd;

	// Calcula dias restantes
	const diffTime = promoEnd.getTime() - now.getTime();
	const daysRemaining = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

	return {
		isActive,
		daysRemaining,
		promoStart,
		promoEnd,
	};
}

export default function AnoNovoPage() {
	const promoStatus = getPromoStatus();

	const anoNovoData = {
		accordion: [
			{
				title: "Quando a oferta 2026 de Sucesso termina?",
				content:
					"A oferta 2026 de Sucesso é válida de 29 de dezembro de 2025 até 31 de dezembro de 2025. Após essa data, os preços voltam ao normal.",
			},
			{
				title: "Posso combinar a oferta com cupons?",
				content:
					"Sim, você pode combinar as ofertas da campanha 2026 de Sucesso com cupons de desconto válidos e programas de fidelidade.",
			},
			{
				title: "Como funciona o acesso aos cursos?",
				content:
					"O acesso aos cursos é imediato após a confirmação do pagamento. Você pode começar a estudar assim que finalizar sua matrícula!",
			},
			{
				title: "Quais formas de pagamento são aceitas?",
				content:
					"Aceitamos cartão de crédito (parcelado em até 12x), boleto bancário e PIX com desconto adicional.",
			},
		],
	};

	return (
		<div
			className="col w-full items-center relative"
			style={{
				backgroundColor: "#0a1628",
				scrollBehavior: "smooth",
				scrollPaddingTop: "100px",
			}}
		>
			{/* <Fireworks /> */}

			<h1 className="sr-only">
				2026 de Sucesso - Ofertas Especiais em Cursos Jurídicos
			</h1>

			{/* Banner Ano Novo - Topo */}
			{/* <div className="w-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-3 text-center">
				<p className="text-black font-bold text-sm md:text-lg animate-pulse">
					🎯 2026 DE SUCESSO - DE 29/12 A 31/12 🎯
				</p>
			</div> */}

			{/* Hero Section */}
			<div className="flex flex-col items-center justify-center py-8 md:py-16 px-4 text-center">
			
				<h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
					<span className="text-amber-400">2026</span>
					<br />
					<span className="text-white">de sucesso!</span>
				</h2>
				<p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl break-words hyphens-none">
					Desejamos um 2026 de muito sucesso... Seja nos Concursos Públicos, no Exame de Ordem ou turbinando sua Advocacia com nossas Pós-graduações
				</p>

				{/* Contador de dias restantes */}
				{promoStatus.isActive && (
					<div className="bg-gradient-to-r from-amber-600 to-yellow-500 rounded-2xl p-6 mb-8 shadow-2xl">
						<p className="text-white text-sm md:text-base mb-2">
							O presente termina em:
						</p>
						<p className="text-white text-3xl md:text-4xl font-bold">
							{promoStatus.daysRemaining}{" "}
							{promoStatus.daysRemaining === 1 ? "DIA" : "DIAS"}
						</p>
					</div>
				)}

				{/* Botões CTA */}
				<div className="flex flex-col md:flex-row gap-4 justify-center items-center">
					<Button className="min-w-[280px] transform rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 px-8 py-4 font-bold text-lg text-black shadow-lg transition-all duration-300 hover:scale-105 hover:from-amber-600 hover:to-yellow-600">
						<a
							href="#produtos"
							className="flex items-center gap-2"
						>
							 VER TODAS AS OFERTAS
						</a>
					</Button>

					<Button className="min-w-[280px] bg-white hover:bg-gray-100 text-black font-bold py-4 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all">
						<a
							href="#produtos"
							className="flex items-center gap-2"
						>
							 GARANTIR MINHA VAGA
						</a>
					</Button>
				</div>
			</div>

			{/* Benefícios */}
			<div className="w-full bg-gradient-to-b from-transparent to-amber-900/20 py-12 px-4">
				<div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
					<div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-amber-500/30">
						<span className="text-4xl mb-4 block">🎁</span>
						<h3 className="text-white font-bold text-lg mb-2">
							Descontos Exclusivos
						</h3>
						<p className="text-gray-300 text-sm">
							Ofertas válidas somente até 31/12
						</p>
					</div>
					<div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-amber-500/30">
						<span className="text-4xl mb-4 block">🚀</span>
						<h3 className="text-white font-bold text-lg mb-2">
							Acesso Imediato
						</h3>
						<p className="text-gray-300 text-sm">
							Comece a estudar assim que finalizar sua matrícula
						</p>
					</div>
					<div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-amber-500/30">
						<span className="text-4xl mb-4 block">💳</span>
						<h3 className="text-white font-bold text-lg mb-2">
							Parcele em até 12x
						</h3>
						<p className="text-gray-300 text-sm">
							Condições especiais de pagamento durante a oferta
						</p>
					</div>
				</div>
			</div>

			{/* Faixa de urgência */}
			<div className="w-full bg-gradient-to-r from-red-600 via-red-500 to-red-600 py-4 text-center">
				<p className="text-white font-bold text-base md:text-xl">
					🎯 ÚLTIMA CHANCE DE COMEÇAR 2026 COM SUCESSO! 🎯
				</p>
			</div>

			{/* Descontos Específicos */}
			<div className="w-full bg-gradient-to-b from-amber-900/20 to-transparent py-12 px-4">
				<div className="max-w-6xl mx-auto">
					<h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
						🎯 Descontos Especiais 2026 de Sucesso
					</h2>
					<p className="text-center text-amber-300 text-sm mb-6 italic">
						(Valores especiais válidos exclusivamente com o uso do cupom)
					</p>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						<DiscountCard
							title="PÓS-GRADUAÇÃO"
							discount="Pós • 12x de R$ 124"
							coupon="SUCESSO2026"
							icon=""
						/>
						<DiscountCard
							title="PROCURADORIAS"
							discount="Procuradorias – 12 meses • 12x de R$ 99"
							coupon="CONCURSOS2026"
							icon=""
							subtitle="Procuradorias – 18 meses • 12x de R$ 129"
						/>
						<DiscountCard
							title="TRIBUNAIS"
							discount="Tribunais – 12 meses • 12x de R$ 99"
							coupon="CONCURSOS2026"
							icon=""
							subtitle="Tribunais – 18 meses • 12x de R$ 129"
						/>
						<DiscountCard
							title="ENAM"
							discount="ENAM – 12 meses • 12x de R$ 149"
							coupon="CONCURSOS2026"
							icon=""
							subtitle="ENAM – 24 meses • 12x de R$ 199"
						/>
						<DiscountCard
							title="ASSINATURA OAB"
							discount="Assinatura OAB – 6 meses (46º Exame) • 12x de R$ 99"
							coupon="NOMENALISTA2026"
							icon=""
							subtitle="Assinatura OAB – 12 meses (47º Exame) • 12x de R$ 149"
						/>
					</div>
				</div>
			</div>

			<ProductsSection />

			{/* Faixa final */}
			<div className="w-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-4 text-center">
				<p className="text-black font-bold text-base md:text-xl">
					🎯 BEM-VINDO AO 2026 DE SUCESSO! 🎯
				</p>
			</div>

			<div className="wrapper col max-w-7xl items-center gap-12 md:gap-20 px-4 md:p-5 py-12">
				<Blog isDarkBackground />
				<AccordionMarkdown
					className="w-full text-white"
					items={anoNovoData.accordion}
				/>
			</div>

			{/* Indicador de urgência flutuante no desktop */}
			{promoStatus.isActive && (
				<div className="hidden md:block fixed top-30 right-4 z-40 bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-4 py-3 rounded-full shadow-2xl border-2 border-white animate-pulse">
					<div className="text-center">
						<div className="font-bold text-sm">
							🎯 2026 SUCESSO
						</div>
						<div className="text-xs">
							Termina em {promoStatus.daysRemaining} {promoStatus.daysRemaining === 1 ? "dia" : "dias"}!
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
