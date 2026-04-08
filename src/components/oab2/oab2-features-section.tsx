import { exclusiveInfos } from "@/constants/course-data";

const Oab2FeaturesSection = () => {
	return (
		<section className="w-full py-3 sm:py-5">
			<div className="col gap-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-8">
				<div className="col gap-2 text-slate-900">
					<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
						Diferenciais da preparação
					</p>
					<h2 className="font-bold text-xl leading-tight sm:text-2xl">
						Uma metodologia completa para chegar forte na prova prático-profissional.
					</h2>
					<p className="max-w-3xl text-slate-600 text-sm leading-relaxed sm:text-base">
						Do passo a passo inicial aos simulados, você estuda com foco no que
						mais impacta sua aprovação na 2ª fase.
					</p>
				</div>

				<div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
					{exclusiveInfos.oab2.map((feature) => (
						<div
							key={feature}
							className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-3"
						>
							<span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-course-oab-primary" />
							<p className="font-medium text-slate-700 text-sm leading-relaxed">
								{feature}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export { Oab2FeaturesSection };
