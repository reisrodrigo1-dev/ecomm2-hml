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
			"Espelho de correção e prova analisados por uma IA especializada em recursos 2ª fase OAB. Analisa as chances e elabora a minuta do recurso que é revisada pelos professores.",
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
		label: "Revisão da minuta (pelo professor)",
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
				<div className="flex size-6 items-center justify-center rounded-full bg-green-500/50">
					<Check
						className="size-3.5 text-green-400"
						strokeWidth={2.5}
					/>
				</div>
			</div>
		);
	return (
		<span className="text-center font-medium text-white/90 text-xs">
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
							Recurso 2ª Fase OAB 45º Exame
						</h1>
						<h2 className="mb-4 font-bold text-lg text-white leading-tight md:text-xl">
							Estamos juntos com você até a aprovação
						</h2>
						<p className="mb-6 text-lg text-white leading-relaxed md:text-xl">
							Com a publicação do resultado preliminar e a abertura do prazo de
							recurso (de 18 a 20 de Março), disponibilizamos ferramentas e
							orientações para recurso de todas as áreas.
						</p>
					</div>

					<div className="mb-6 grid grid-cols-6 gap-8 lg:flex-row [&_h3]:text-center [&_h3]:text-[#C8102E] [&_p]:text-[#1A1A1A]">
						<div className="col-span-6">
							<Iframe
								src="https://www.youtube.com/embed/LJwIdiPSUlU?si=qElfxdV6fYASIqE8"
								alt="YouTube video player"
							/>
						</div>

						<div
							className="col-span-6 rounded-xl bg-white p-6 shadow-2xl transition-shadow hover:shadow-3xl md:col-span-2"
							style={{ borderTop: "4px solid #8B1538" }}
						>
							<h3 className="mb-2 font-bold text-xl">
								Recurso (Plataforma Gratuita)
							</h3>
							<p className="space-y-2 text-left">
								Inserção dos dados na Área do aluno e geração gratuita do
								recurso.
							</p>
						</div>
						<div
							className="col-span-6 rounded-xl bg-white p-6 shadow-2xl transition-shadow hover:shadow-3xl md:col-span-2"
							style={{ borderTop: "4px solid #8B1538" }}
						>
							<h3 className="mb-2 font-bold text-xl">
								Mentoria de Recurso IA Pro (Recomendada)
							</h3>
							<p className="space-y-2 text-left">
								Espelho de correção e prova analisados por uma IA especializada
								em recursos 2ª fase OAB. Analisa as chances e elabora a minuta
								do recurso que é revisada pelos professores.
							</p>
						</div>

						<div
							className="col-span-6 rounded-xl bg-white p-6 shadow-2xl transition-shadow hover:shadow-3xl md:col-span-2"
							style={{ borderTop: "4px solid #8B1538" }}
						>
							<h3 className="mb-3 font-bold text-xl">
								Mentoria de Recurso Premium
							</h3>
							<p style={{ color: "#1A1A1A" }}>
								Serviço premium com remessa dos arquivos, elaboração da minuta e
								contato direto com professor.
							</p>
						</div>
					</div>
				</div>
			</div>

			<div className="wrapper w-full px-4 py-8">
				<div className="overflow-hidden rounded-xl border border-white/10 shadow-xl">
					<Table>
						<TableHeader>
							<TableRow className="border-b-0 hover:bg-transparent">
								<TableHead className="w-50 bg-white/5 py-4" />
								{plans.map((plan, i) => (
									<TableHead
										key={i}
										className={cn(
											"py-5 text-center align-bottom",
											plan.highlight
												? "bg-blue-800 text-white"
												: "bg-white/5 text-white",
										)}
									>
										<div className="flex flex-col items-center gap-1.5">
											{plan.badge && (
												<Badge className="bg-white/20 font-semibold text-[10px] text-white uppercase tracking-wider hover:bg-white/20">
													{plan.badge}
												</Badge>
											)}
											<span className="font-bold text-lg leading-tight">
												{plan.name}
											</span>
										</div>
									</TableHead>
								))}
							</TableRow>

							<TableRow className="border-white/10 border-b hover:bg-transparent">
								<TableHead className="bg-white/5 py-3 font-semibold text-white/90 text-xs uppercase tracking-wider">
									Sobre o plano
								</TableHead>
								{plans.map((plan, i) => (
									<TableHead
										key={i}
										className={cn(
											"py-3 text-center align-top font-normal text-sm text-white/90 leading-relaxed",
											"bg-white/3",
										)}
									>
										{plan.description}
									</TableHead>
								))}
							</TableRow>
						</TableHeader>

						<TableBody>
							{features.map((feature, fi) => (
								<TableRow
									key={fi}
									className={cn(
										"border-white/10 border-b transition-colors",
										fi % 2 === 0 ? "bg-white/2" : "bg-white/5",
									)}
								>
									<TableCell className="py-3 font-medium text-white/90">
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

							<TableRow className="border-white/20 border-t-2 hover:bg-transparent">
								<TableCell className="bg-white/5 py-3 font-semibold text-white uppercase tracking-wider">
									Informações relevantes
								</TableCell>
								{details.map((detail, di) => (
									<TableCell
										key={di}
										className={cn(
											"py-4 align-top",
											di === 1 ? "bg-blue-800/10" : "bg-white/2",
										)}
									>
										<ul className="space-y-2">
											{detail.items.map((item, ii) => (
												<li
													key={ii}
													className="flex items-start gap-2 text-white/90"
												>
													<Check
														className="mt-0.5 size-3 shrink-0 text-green-400"
														strokeWidth={2.5}
													/>
													<span className="leading-relaxed">{item}</span>
												</li>
											))}
										</ul>
									</TableCell>
								))}
							</TableRow>
							<TableRow className="border-white/20 border-t-2 hover:bg-transparent">
								<TableCell className="bg-white/5 py-3 font-semibold text-white uppercase tracking-wider">
									Preços
								</TableCell>
								{plans.map((item, di) => (
									<TableCell
										key={di}
										className={cn("text-center font-bold text-white")}
									>
										{item.priceSub}
									</TableCell>
								))}
							</TableRow>
							<TableRow className="border-white/20 border-t-2 hover:bg-transparent">
								<TableCell className="bg-white/5 py-3 font-semibold text-white uppercase tracking-wider">
									Produtos
								</TableCell>
								<TableCell className={cn("text-center font-bold text-white")}>
									<Button
										asChild
										className="bg-green-500/80"
									>
										<Link
											target="_blank"
											href={"https://aluno.meucurso.com.br"}
										>
											Recurso (Plataforma Gratuita)
										</Link>
									</Button>
								</TableCell>
								<TableCell className={cn("text-center font-bold text-white")}>
									<Button
										asChild
										className="bg-green-500/80"
									>
										<a href={"#ia-pro"}>Comprar Agora</a>
									</Button>
								</TableCell>
								<TableCell className={cn("text-center font-bold text-white")}>
									<Button
										asChild
										className="bg-green-500/80"
									>
										<a href={"#premium"}>Comprar Agora</a>
									</Button>
								</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</div>
			</div>
			<span
				id="ia-pro"
				className="m-25"
			/>

			<ProductCarouselRender
				categoryName="Mentoria de Recursos - IA Pro"
				category={CategoryIds.MENTORIA_RECURSOS_2}
				categoryUrlKey="mentoria-de-recurso"
				background="dark"
			/>

			<span
				id="premium"
				className="m-25 mb-30"
			/>

			<ProductCarouselRender
				categoryName="Mentoria de Recursos - Premium"
				category={CategoryIds.MENTORIA_RECURSOS}
				categoryUrlKey="oab-2-fase-mentoria-de-recurso"
				background="dark"
			/>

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
