import Link from "next/link";
import { Button } from "@/components/ui/button";

const Oab2HeroSection = () => {
	return (
		<section className="w-full px-3 py-6 sm:px-0 sm:py-10">
			<div className="rounded-3xl border border-red-300/25 bg-gradient-to-br from-slate-950 via-red-950/85 to-zinc-950 p-5 shadow-[0_24px_70px_-35px_rgba(10,10,10,0.9)] sm:p-8">
				<div className="col gap-5 text-white">
					<p className="w-max rounded-full border border-red-200/50 bg-red-300/15 px-3 py-1 font-semibold text-red-100 text-xs uppercase tracking-wide">
						OAB 2ª fase MeuCurso
					</p>

					<div className="col gap-3">
						<h2 className="max-w-4xl font-semibold text-2xl leading-tight sm:text-3xl lg:text-4xl">
							Aprovação na 2ª fase com peça estratégica e treino intensivo.
						</h2>
						<p className="max-w-3xl text-slate-200 text-sm leading-relaxed sm:text-base">
							Método direcionado para a prova prático-profissional, com simulados,
							correção e orientação de professores especialistas.
						</p>
					</div>

					<div className="grid gap-3 text-xs sm:grid-cols-3 sm:text-sm">
						<div className="rounded-xl border border-red-200/20 bg-zinc-900/45 px-3 py-3">
							<span className="font-bold">8+ simulados*</span>
							<p className="text-slate-300">com treino prático e feedback</p>
						</div>
						<div className="rounded-xl border border-red-200/20 bg-zinc-900/45 px-3 py-3">
							<span className="font-bold">Correção individual*</span>
							<p className="text-slate-300">foco no que eleva sua nota</p>
						</div>
						<div className="rounded-xl border border-red-200/20 bg-zinc-900/45 px-3 py-3">
							<span className="font-bold">Peças e questões*</span>
							<p className="text-slate-300">método aplicado ao padrão FGV</p>
						</div>
					</div>

					<p className="text-slate-300 text-xs leading-relaxed">
						*Quantidades e benefícios podem mudar de acordo com o plano escolhido
						no momento da matrícula.
					</p>

					<div className="flex flex-wrap items-center gap-3 pt-1">
						<Button
							asChild
							size="lg"
							className="bg-course-oab-primary px-7 hover:brightness-110"
						>
							<Link href="#vitrine-oab2">Explorar cursos</Link>
						</Button>
						<Link
							href="#planos-oab2"
							className="font-semibold text-sm text-white underline underline-offset-4 hover:text-slate-200"
						>
							Comparar planos
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export { Oab2HeroSection };
