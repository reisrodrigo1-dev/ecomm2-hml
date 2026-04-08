import Link from "next/link";
import { Button } from "@/components/ui/button";

const ContestHeroSection = () => {
	return (
		<section className="w-full px-3 py-10 sm:px-0 sm:py-14">
			<div className="rounded-3xl border border-sky-300/35 bg-gradient-to-br from-slate-950 via-sky-950 to-indigo-950 p-6 shadow-[0_30px_80px_-30px_rgba(2,6,23,0.85)] sm:p-10">
				<div className="col gap-6 text-white">
					<p className="w-max rounded-full border border-sky-200/50 bg-sky-300/15 px-3 py-1 font-semibold text-sky-100 text-xs tracking-wide uppercase">
						Concursos Públicos
					</p>

					<div className="col gap-4">
						<h2 className="max-w-4xl font-semibold text-3xl leading-tight sm:text-4xl lg:text-5xl">
							Preparação direcionada para concursos com foco em resultado.
						</h2>
						<p className="max-w-3xl text-base text-slate-200 leading-relaxed sm:text-lg">
							Concursos atualizados, estudo verticalizado e professores
							especialistas para você acelerar sua aprovação em carreiras
							jurídicas.
						</p>
					</div>

					<div className="grid gap-3 text-sm sm:grid-cols-3 sm:text-base">
						<div className="rounded-xl border border-slate-200/20 bg-slate-900/45 px-4 py-3">
							<span className="font-bold">Aulas + PDF + questões</span>
							<p className="text-slate-300">preparação completa e objetiva</p>
						</div>
						<div className="rounded-xl border border-slate-200/20 bg-slate-900/45 px-4 py-3">
							<span className="font-bold">Organização de estudos</span>
							<p className="text-slate-300">método para manter constância</p>
						</div>
						<div className="rounded-xl border border-slate-200/20 bg-slate-900/45 px-4 py-3">
							<span className="font-bold">Conteúdo verticalizado</span>
							<p className="text-slate-300">foco no que mais cai em prova</p>
						</div>
					</div>

					<div className="flex flex-wrap items-center gap-3 pt-2">
						<Button
							asChild
							size="lg"
							className="bg-course-contests-primary px-7 hover:brightness-110"
						>
							<Link href="#concursos-categorias">Explorar concursos</Link>
						</Button>
						<Link
							href="#vitrine-concursos"
							className="font-semibold text-white underline underline-offset-4 hover:text-white/80"
						>
							Ver cursos disponíveis
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export { ContestHeroSection };
