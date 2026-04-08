import type { Metadata } from "next";
import Link from "next/link";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Blog } from "@/components/blog/blog";
import { ProductShowcase } from "@/components/product/product-showcase";
import { GtmTrigger } from "@/components/special/gtm-trigger";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import { Button } from "@/components/ui/button";
import { BannerId } from "@/constants/banners-data";
import { categoriesHome } from "@/constants/home/home-data";
import { motivesToBuy } from "@/constants/motives-to-buy-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	title: "Início | MeuCurso",
};

const homeVisual = {
	cardShadow: "shadow-[0_20px_55px_-35px_rgba(15,23,42,0.45)]",
	strongShadow: "shadow-[0_26px_70px_-40px_rgba(15,23,42,0.55)]",
	accentChip: "bg-course-contests-primary",
};

const objectiveTracks = [
	{
		title: "Quero passar na 1ª fase",
		description:
			"Cronograma guiado, questões e método para construir consistência.",
		href: "/cursos/cursos-oab-1fase",
	},
	{
		title: "Quero avançar na 2ª fase",
		description:
			"Preparação por área, peças prático-profissionais e correção direcionada.",
		href: "/cursos/cursos-oab-2fase",
	},
	{
		title: "Quero concursos públicos",
		description:
			"Cursos verticais para tribunais, procuradorias, ENAM e assinaturas.",
		href: "/cursos/concursos-publicos",
	},
	{
		title: "Quero pós-graduação",
		description:
			"Especialização com aplicação prática e professores referência no mercado.",
		href: "/cursos/pos-graduacao",
	},
];

const campaignLinks = [
	{
		label: "1ª Fase",
		href: "/cursos/cursos-oab-1fase",
	},
	{
		label: "2ª Fase",
		href: "/cursos/cursos-oab-2fase",
	},
	{
		label: "Concursos",
		href: "/cursos/concursos-publicos",
	},
];

export default async function Home() {
	return (
		<div className="col w-full items-center justify-center">
			<BannerCarouselRender
				stripe
				id={BannerId.HOME}
			/>

			<div className="contain col items-center justify-center gap-10 py-10">
				{/* UTILIZAR EM CAMPANHAS ESPECIAIS */}
				{/*
				<section className="w-full rounded-3xl border border-sky-300/35 bg-gradient-to-br from-slate-950 via-sky-950 to-indigo-950 px-5 py-10 shadow-[0_35px_80px_-30px_rgba(15,23,42,0.75)] sm:px-10">
					<div className="col gap-6 text-white">
						<p className="w-max rounded-full border border-sky-200/50 bg-sky-300/15 px-3 py-1 font-semibold text-sky-100 text-xs uppercase tracking-wide">
							Sua aprovação começa aqui
						</p>
						<div className="col gap-4">
							<h1 className="max-w-4xl font-semibold text-3xl leading-tight sm:text-4xl lg:text-5xl">
								Escolha o curso certo e acelere sua jornada no Direito.
							</h1>
							<p className="max-w-3xl text-slate-200 text-base leading-relaxed sm:text-lg">
								Cursos completos com videoaulas, materiais objetivos e método
								orientado para resultado em OAB, concursos e pós-graduação.
							</p>
						</div>
						<div className="flex flex-wrap items-center gap-3">
							<Button
								asChild
								size="lg"
								className="bg-course-contests-primary px-7 hover:brightness-110"
							>
								<a href="#cursos-home">Começar agora</a>
							</Button>
							<a
								href="#destaques-home"
								className="font-semibold text-white underline underline-offset-4 hover:text-slate-200"
							>
								Ver cursos e destaques
							</a>
						</div>
					</div>
				</section>
				*/}

				<section
					id="cursos-home"
					className={cn(
						"w-full scroll-mt-24 rounded-3xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white px-4 py-8 sm:px-8",
						homeVisual.cardShadow,
					)}
				>
					<div className="col items-center gap-2 pt-2 text-center">
						<p className="font-semibold text-course-contests-primary text-sm uppercase tracking-wide">
							Cursos por objetivo
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							Encontre o caminho ideal para o seu momento
						</h2>
						<p className="max-w-3xl text-slate-600 text-sm leading-relaxed sm:text-base">
							Escolha sua meta e vá direto para um curso estruturado para
							converter estudo em resultado.
						</p>
					</div>
					<div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
						{objectiveTracks.map((track) => (
							<Link
								key={track.href}
								href={track.href}
								className="col gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-course-contests-primary/35 hover:shadow-lg"
							>
								<p className="font-semibold text-slate-900 text-base leading-tight">
									{track.title}
								</p>
								<p className="text-slate-600 text-sm leading-relaxed">
									{track.description}
								</p>
								<span className="mt-1 font-semibold text-course-contests-primary text-sm">
									Explorar cursos
								</span>
							</Link>
						))}
					</div>
				</section>

				<section
					id="destaques-home"
					className="w-full scroll-mt-24 rounded-3xl border border-slate-800/10 bg-gradient-to-b from-slate-950/[0.03] via-sky-950/[0.04] to-indigo-950/[0.03] px-3 py-8 sm:px-6"
				>
					<div className="mb-2 col items-center gap-2 text-center">
						<p className="font-semibold text-course-contests-primary text-sm uppercase tracking-wide">
							Cursos em destaque
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							Escolha o curso certo para começar hoje
						</h2>
					</div>
					<ProductShowcase
						mapItems={categoriesHome}
						defaultValue={categoriesHome[0].id.toString()}
					/>
				</section>

				<section
					className={cn(
						"w-full rounded-3xl border border-slate-200 bg-linear-to-b from-white to-slate-50/80 px-4 py-8 sm:px-6 sm:py-10 lg:px-8",
						homeVisual.strongShadow,
					)}
				>
					<div className="mb-7 text-center sm:mb-8">
						<p className="font-semibold text-red-600 text-xs uppercase tracking-[0.2em] sm:text-sm">
							Indicadores de confiança
						</p>
						<h2 className="mt-2 font-bold text-2xl text-slate-900 leading-tight sm:text-3xl lg:text-4xl">
							Resultados que comprovam nossa metodologia
						</h2>
						<p className="mx-auto mt-2 max-w-2xl text-slate-600 text-sm sm:text-base">
							Números reais de desempenho, satisfação e alcance para você
							escolher com segurança.
						</p>
					</div>

					<div className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible lg:grid-cols-3 xl:grid-cols-5">
						{motivesToBuy.map((item) => (
							<MotivesToBuyCard
								title={item.title}
								key={item.title}
								content={item.content}
								accentClassName={homeVisual.accentChip}
								chipClassName={homeVisual.accentChip}
							/>
						))}
					</div>
				</section>

				<Blog />

				<section
					className={cn(
						"w-full rounded-3xl border border-sky-200 bg-gradient-to-r from-sky-100 via-white to-indigo-100 px-5 py-8 text-center sm:px-8 sm:py-10",
						homeVisual.strongShadow,
					)}
				>
					<div className="col items-center gap-3">
						<p className="font-semibold text-course-contests-primary text-xs uppercase tracking-[0.22em] sm:text-sm">
							Última chamada
						</p>
						<h2 className="font-bold text-2xl text-slate-900 leading-tight sm:text-3xl lg:text-4xl">
							Pronto para acelerar sua aprovação?
						</h2>
						<p className="max-w-3xl text-slate-600 text-sm leading-relaxed sm:text-base">
							Escolha o curso ideal e comece hoje com método, acompanhamento e
							conteúdo focado no que mais cai.
						</p>
						<Button
							asChild
							size="lg"
							className="mt-2 bg-course-contests-primary px-8 hover:brightness-110"
						>
							<a href="#cursos-home">Escolher meu curso</a>
						</Button>
					</div>
				</section>
			</div>

			<GtmTrigger
				event={{
					event: "homeView",
					ecommerce: { page_type: "home" },
				}}
			/>
		</div>
	);
};
