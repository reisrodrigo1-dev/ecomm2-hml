import Link from "next/link";
import { Button } from "@/components/ui/button";

const PosHeroSection = () => {
	return (
		<section className="w-full px-3 py-10 sm:px-0 sm:py-14">
			<div className="rounded-3xl border border-white/20 bg-linear-to-br from-black/20 via-transparent to-black/30 p-6 shadow-2xl backdrop-blur-sm sm:p-10">
				<div className="col gap-6 text-white">
					<p className="w-max rounded-full border border-white/30 bg-white/10 px-3 py-1 font-semibold text-xs tracking-wide uppercase">
						Pós-Graduação MeuCurso
					</p>

					<div className="col gap-4">
						<h1 className="max-w-4xl font-semibold text-3xl leading-tight sm:text-4xl lg:text-5xl">
							A pós que transforma teoria em atuação real na advocacia.
						</h1>
						<p className="max-w-3xl text-base text-white/85 leading-relaxed sm:text-lg">
							Programas com foco em prática profissional, professores
							referências e trilhas flexíveis para você crescer na carreira
							jurídica com segurança.
						</p>
					</div>

					<div className="grid gap-3 text-sm sm:grid-cols-3 sm:text-base">
						<div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
							<span className="font-bold">6 a 12 meses</span>
							<p className="text-white/80">duração média das trilhas</p>
						</div>
						<div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
							<span className="font-bold">Aulas no seu ritmo</span>
							<p className="text-white/80">formato flexível e prático</p>
						</div>
						<div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
							<span className="font-bold">Certificação rápida</span>
							<p className="text-white/80">em até 60 dias após conclusão</p>
						</div>
					</div>

					<div className="flex flex-wrap items-center gap-3 pt-2">
						<Button
							asChild
							size="lg"
							className="bg-course-pos-exclusive-primary px-7 hover:brightness-110"
						>
							<Link href="#vitrine-pos">Explorar cursos</Link>
						</Button>
				
					</div>
				</div>
			</div>
		</section>
	);
};

export { PosHeroSection };
