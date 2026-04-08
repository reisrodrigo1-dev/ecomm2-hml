import type { Metadata } from "next";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ContestFeaturesSection } from "@/components/contest/contest-features-section";
import { ContestHeroSection } from "@/components/contest/contest-hero-section";
import { CourseCarouselVideo } from "@/components/courses/course-carousel-video";
import { CourseNav } from "@/components/courses/course-nav";
import { ProductShowcase } from "@/components/product/product-showcase";
import { BannerId } from "@/constants/banners-data";
import {
	categoryEnumCONT,
	contestCards,
	contestVideos,
} from "@/constants/contest/contest-data";

export const metadata: Metadata = {
	title: "Concursos Públicos Jurídicos | MeuCurso",
	description:
		"Prepare-se para concursos públicos jurídicos com concursos atualizados, estudo verticalizado e professores especialistas. Escolha sua área e acelere sua aprovação.",
};

export default function ContestCoursePage() {
	return (
		<div>
			<h1 className="sr-only">Curso Preparatório para Concursos Jurídicos</h1>
			<BannerCarouselRender id={BannerId.CONT} />
			<div className="col wrapper gap-12">
				<ContestHeroSection />
				<section
					id="concursos-categorias"
					className="rounded-3xl border border-sky-100 bg-gradient-to-b from-sky-50/70 to-white px-4 py-8 shadow-[0_20px_50px_-40px_rgba(15,23,42,0.45)] sm:px-8"
				>
					<div className="col items-center gap-2 pt-2 text-center">
						<p className="font-semibold text-course-contests-primary text-sm uppercase tracking-wide">
							Seu Próximo Passo
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							Selecione o concurso ideal para sua carreira
						</h2>
						<p className="max-w-3xl text-slate-600 text-sm leading-relaxed sm:text-base">
							Cada concurso foi estruturado para diferentes perfis de concurso,
							com foco no conteúdo que mais impacta seu desempenho.
						</p>
					</div>
					<CourseNav cards={contestCards} />
				</section>
				<section
					id="vitrine-concursos"
					className="rounded-3xl border border-slate-800/10 bg-gradient-to-b from-slate-950/[0.03] via-sky-950/[0.04] to-indigo-950/[0.03] px-3 py-8 sm:px-6"
				>
					<div className="mb-2 col items-center gap-2 text-center">
						<p className="font-semibold text-course-contests-primary text-sm uppercase tracking-wide">
							Cursos Disponíveis
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							Compare opções e escolha seu curso ideal
						</h2>
					</div>
					<ProductShowcase
						mapItems={categoryEnumCONT}
						defaultValue={categoryEnumCONT[0].id}
						cardVariant="showcase-layout"
					/>
				</section>
				<ContestFeaturesSection />
				<section>
					<CourseCarouselVideo
						videos={contestVideos}
						title="Por onde começar sua preparação para concursos"
					/>
				</section>
			</div>
		</div>
	);
}
