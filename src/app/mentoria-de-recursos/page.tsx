import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FAQ } from "@/components/accordion/faq";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { Iframe } from "@/components/special/iframe";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { CategoryIds } from "@/constants/categories-data";
import { mentoriaFAQ } from "@/constants/common/faq-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	title: "Mentoria de Recursos - Cursos Jurídicos",
	description:
		"Descubra nossa seleção completa de cursos jurídicos. Pós-Graduação, OAB 1ª e 2ª Fase, Concursos Públicos e Atualizações.",
};

// ─── Pricing Table Data ───────────────────────────────────────────────────────

const plans = [
	{
		name: "Plataforma Gratuita",
		description:
			"Inserção dos dados na Área do aluno e geração gratuita do recurso.",
		price: "Gratuito",
		priceSub: null,
		highlight: false,
		badge: null,
	},
	{
		name: "Mentoria IA Pro",
		description:
			"Espelho correção e prova analisada por IA especializada em recursos 2ª fase.",
		price: "R$ 279",
		priceSub: "R$ 299 no site",
		highlight: true,
		badge: "Recomendada",
	},
	{
		name: "Mentoria Premium",
		description:
			"Serviço premium com remessa dos arquivos, elaboração da minuta e contato direto com professor.",
		price: "R$ 449",
		priceSub: "R$ 499 no site",
		highlight: false,
		badge: null,
	},
];

const features = [
	{ label: "Análise das chances", values: [true, true, true] },
	{ label: "Elaboração da minuta", values: [true, true, true] },
	{ label: "Upload da prova para revisão", values: [false, true, true] },
	{
		label: "Revisão da minuta",
		values: [false, "Individualizada", "Individualizada"],
	},
	{
		label: "Acesso ao professor",
		values: [false, false, "Teams ou WhatsApp"],
	},
];

const details = [
	{
		items: [
			"Recurso elaborado pela área do aluno MeuCurso",
			"100% Gratuito",
			"Resposta enviada em até 3 horas",
			"O candidato deve observar o prazo de protocolo no site da OAB/FGV",
		],
	},
	{
		items: [
			"Sistema exclusivo de análise da prova e chances recursais",
			"Link enviado via WhatsApp em até 24 horas após aquisição",
			"Análise pela IA especializada em recurso de 2ª fase",
			"Minuta revisada pelo professor individualmente",
			"Resposta encaminhada pelo WhatsApp dentro do prazo recursal",
			"Vagas limitadas e prazo de inscrição restrito",
		],
	},
	{
		items: [
			"Aluno seleciona o professor no momento da inscrição",
			"Professor entra em contato em até 24 horas",
			"Sessão individual via Teams ou WhatsApp",
			"Remessa do espelho pela Plataforma MeuCurso",
			"Minuta entregue após a sessão para protocolo pelo aluno",
			"Vagas limitadas por professor",
		],
	},
];

function FeatureValue({ value }: { value: boolean | string }) {
	if (value === false)
		return <Minus className="mx-auto size-4 text-white/20" />;
	if (value === true)
		return (
			<div className="flex justify-center">
				<div className="flex size-6 items-center justify-center rounded-full bg-red-500/20">
					<Check
						className="size-3.5 text-red-400"
						strokeWidth={2.5}
					/>
				</div>
			</div>
		);
	return (
		<span className="text-center font-medium text-white/70 text-xs">
			{value}
		</span>
	);
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MentoriaPage() {
	return (
		<div className="col relative w-full scroll-pt-25 items-center bg-[#121212]">
			<div className="mb-8 w-full bg-[#C8102E] px-4 py-8">
				<div className="mx-auto max-w-7xl">
					<div className="mb-8 text-center">
						<h1 className="mb-4 font-bold text-2xl text-white leading-tight md:text-4xl">
							Estamos juntos com você até a aprovação
						</h1>
						<p className="mb-6 text-lg text-white leading-relaxed md:text-xl">
							Assim que o resultado for publicado, disponibilizaremos suporte
							completo para todos os alunos — tanto para quem foi aprovado
							quanto para quem precisará interpor recurso.
						</p>
					</div>

					<div className="mb-6 grid grid-cols-8 gap-8 lg:flex-row [&_h3]:text-[#C8102E]">
						<div className="col-span-2 rounded-xl border-4 border-[#8B1538] bg-white p-6 shadow-2xl transition-shadow hover:shadow-3xl">
							<h3 className="mb-2 font-bold text-xl">AOS APROVADOS</h3>
							<p
								className="text-left"
								style={{ color: "#1A1A1A" }}
							>
								Além de um presente especial para marcar o início da advocacia,
								o Prof. Marco Antonio realizará um encontro exclusivo para
								orientar os novos advogados sobre o processo de inscrição nos
								quadros da OAB. Chegou o momento de requerer a tão sonhada
								carteira da OAB.
							</p>
						</div>

						<div
							className="col-span-2 rounded-xl bg-white p-6 shadow-2xl transition-shadow hover:shadow-3xl"
							style={{ borderTop: "4px solid #8B1538" }}
						>
							<h3 className="mb-2 text-xl font-bold">
								PARA QUEM PRECISA DE RECURSO
							</h3>
							<p
								className="text-left"
								style={{ color: "#1A1A1A" }}
							>
								Para quem ainda não estiver na lista preliminar, nossa
								plataforma e equipe estarão à disposição para oferecer todo o
								apoio na interposição de recursos.
							</p>
						</div>

						<div className="col-span-4">
							<Iframe
								src="https://www.youtube.com/embed/LJwIdiPSUlU?si=qElfxdV6fYASIqE8"
								alt="YouTube video player"
							/>
						</div>

						<div
							className="rounded-xl bg-white p-6 shadow-2xl transition-shadow hover:shadow-3xl md:col-span-4"
							style={{ borderTop: "4px solid #8B1538" }}
						>
							<h3
								className="mb-2 text-xl font-bold"
								style={{ color: "#C8102E" }}
							>
								Plataforma gratuita de recurso – 2ª fase OAB
							</h3>
							<p
								className="space-y-2 text-left"
								style={{ color: "#1A1A1A" }}
							>
								Para aqueles que não foram aprovados por insuficiência de nota,
								a plataforma realiza a análise individualizada das chances de
								recurso e elabora a minuta do pedido de revisão da nota.
							</p>
						</div>

						<div
							className="col-span-4 rounded-xl bg-white p-6 shadow-2xl transition-shadow hover:shadow-3xl"
							style={{ borderTop: "4px solid #8B1538" }}
						>
							<h3
								className="mb-3 text-xl font-bold"
								style={{ color: "#C8102E" }}
							>
								Mentoria de recurso
							</h3>
							<p style={{ color: "#1A1A1A" }}>
								Para aqueles que desejam um suporte personalizado na elaboração
								do recurso, com contato direto com professores e mentores, serão
								disponibilizados planos de mentoria em todas as áreas da 2ª fase
								da OAB.
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* ── CTA Button ── */}
			<div className="flex w-full justify-center px-4 py-8">
				<Button
					asChild
					className="transform rounded-full border-3 border-[#8B1538] bg-[#C8102E] px-12 py-6 text-xl font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 md:text-2xl"
				>
					<Link
						href="https://aluno.meucurso.com.br/"
						target="_blank"
						className="flex items-center gap-3 uppercase"
					>
						Faça seu recurso gratuito
					</Link>
				</Button>
			</div>

			{/* ── Product Carousels ── */}
			<ProductCarouselRender
				categoryName="Mentoria de Recursos"
				category={CategoryIds.MENTORIA_RECURSOS}
				categoryUrlKey="oab-2-fase-mentoria-de-recurso"
				background="dark"
			/>
			<ProductCarouselRender
				categoryName="Mentoria de Recursos - IA"
				category={CategoryIds.MENTORIA_RECURSOS_2}
				categoryUrlKey="mentoria-de-recurso"
				background="dark"
			/>

			{/* ── Pricing Table ── */}
			<div className="wrapper w-full px-4 py-8">
				<div className="overflow-hidden rounded-xl border border-white/10 shadow-xl">
					<Table>
						<TableHeader>
							{/* Plan names + prices */}
							<TableRow className="border-b-0 hover:bg-transparent">
								<TableHead className="w-50 bg-white/5 py-4" />
								{plans.map((plan, i) => (
									<TableHead
										key={i}
										className={cn(
											"py-5 text-center align-top",
											plan.highlight
												? "bg-red-800 text-white"
												: "bg-white/5 text-white",
										)}
									>
										<div className="flex flex-col items-center gap-1.5">
											{plan.badge && (
												<Badge className="bg-white/20 text-[10px] font-semibold uppercase tracking-wider text-white hover:bg-white/20">
													{plan.badge}
												</Badge>
											)}
											<span className="text-sm font-bold leading-tight">
												{plan.name}
											</span>
											<div className="mt-1">
												<span className="text-xl font-black">{plan.price}</span>
												{plan.priceSub && (
													<p className="mt-0.5 text-[10px] text-white/50">
														{plan.priceSub}
													</p>
												)}
											</div>
										</div>
									</TableHead>
								))}
							</TableRow>

							{/* Descriptions */}
							<TableRow className="border-b border-white/10 hover:bg-transparent">
								<TableHead className="bg-white/5 py-3 text-xs font-semibold uppercase tracking-wider text-white/50">
									Sobre o plano
								</TableHead>
								{plans.map((plan, i) => (
									<TableHead
										key={i}
										className={cn(
											"py-3 text-center align-top text-xs font-normal leading-relaxed text-white/60",
											plan.highlight ? "bg-red-800/20" : "bg-white/[0.03]",
										)}
									>
										{plan.description}
									</TableHead>
								))}
							</TableRow>
						</TableHeader>

						<TableBody>
							{/* Feature rows */}
							{features.map((feature, fi) => (
								<TableRow
									key={fi}
									className={cn(
										"border-b border-white/10 transition-colors",
										fi % 2 === 0 ? "bg-white/[0.02]" : "bg-white/[0.05]",
									)}
								>
									<TableCell className="py-3 text-sm font-medium text-white/70">
										{feature.label}
									</TableCell>
									{feature.values.map((val, vi) => (
										<TableCell
											key={vi}
											className="py-3 text-center"
										>
											<FeatureValue value={val} />
										</TableCell>
									))}
								</TableRow>
							))}

							{/* Details row */}
							<TableRow className="border-white/20 border-t-2 hover:bg-transparent">
								<TableCell className="bg-white/5 py-3 font-semibold text-white/50 text-xs uppercase tracking-wider">
									Informações relevantes
								</TableCell>
								{details.map((detail, di) => (
									<TableCell
										key={di}
										className={cn(
											"py-4 align-top",
											di === 1 ? "bg-red-800/10" : "bg-white/2",
										)}
									>
										<ul className="space-y-2">
											{detail.items.map((item, ii) => (
												<li
													key={ii}
													className="flex items-start gap-2 text-white/60 text-xs"
												>
													<Check
														className="mt-0.5 size-3 shrink-0 text-red-400"
														strokeWidth={2.5}
													/>
													<span className="leading-relaxed">{item}</span>
												</li>
											))}
										</ul>
									</TableCell>
								))}
							</TableRow>
						</TableBody>
					</Table>
				</div>
			</div>

			{/* ── FAQ ── */}
			<div className="w-full bg-[#1A1A1A] py-12 md:py-16">
				<div className="flex w-full flex-col items-center px-4">
					<h2 className="mb-8 text-center font-bold text-2xl text-white md:text-3xl">
						Perguntas Frequentes
					</h2>
					<div className="w-full max-w-4xl">
						<FAQ
							backgroundColor="dark"
							items={mentoriaFAQ}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
