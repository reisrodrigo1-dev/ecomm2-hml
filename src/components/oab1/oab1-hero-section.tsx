import Link from "next/link";
import { Button } from "@/components/ui/button";

const Oab1HeroSection = () => {
	return (
		<section className="w-full px-3 py-6 sm:px-0 sm:py-10">
			<div className="rounded-3xl border border-red-300/25 bg-gradient-to-br from-slate-950 via-red-950/85 to-zinc-950 p-5 shadow-[0_24px_70px_-35px_rgba(10,10,10,0.9)] sm:p-8">
				<div className="col gap-5 text-white">
					<p className="w-max rounded-full border border-red-200/50 bg-red-300/15 px-3 py-1 font-semibold text-red-100 text-xs uppercase tracking-wide">
						OAB 1ª fase MeuCurso
					</p>

					<div className="col gap-3">
						<h2 className="max-w-4xl font-semibold text-2xl leading-tight sm:text-3xl lg:text-4xl">
							Preparação completa para passar na 1ª fase com método e constância.
						</h2>
						<p className="max-w-3xl text-slate-200 text-sm leading-relaxed sm:text-base">
							Estudo orientado por cronograma, revisões estratégicas e foco nas disciplinas que mais pesam na prova.
						</p>
					</div>

					<div className="grid gap-3 text-xs sm:grid-cols-3 sm:text-sm">
						<div className="rounded-xl border border-red-200/20 bg-zinc-900/45 px-3 py-3">
							<span className="font-bold">Aulas ao vivo e gravadas*</span>
							<p className="text-slate-300">estude no seu ritmo com suporte</p>
						</div>
						<div className="rounded-xl border border-red-200/20 bg-zinc-900/45 px-3 py-3">
							<span className="font-bold">Cronograma inteligente*</span>
							<p className="text-slate-300">priorize o que mais cai no exame</p>
						</div>
						<div className="rounded-xl border border-red-200/20 bg-zinc-900/45 px-3 py-3">
							<span className="font-bold">Treino e revisao*</span>
							<p className="text-slate-300">método aplicado ao padrão FGV</p>
						</div>
					</div>

					<p className="text-slate-300 text-xs leading-relaxed">
						*Quantidades e benefícios podem mudar de acordo com o plano escolhido no momento da matrícula.
					</p>

					<div className="flex flex-wrap items-center gap-3 pt-1">
						<Button
							asChild
							size="lg"
							className="bg-course-oab-primary px-7 hover:brightness-110"
						>
							<Link href="#cursos-oab1">Explorar cursos</Link>
						</Button>
						<Link
							href="#calendario-oab1"
							className="font-semibold text-sm text-white underline underline-offset-4 hover:text-slate-200"
						>
							Ver calendário
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export { Oab1HeroSection };
