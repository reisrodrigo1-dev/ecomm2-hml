import { exclusiveInfos } from "@/constants/course-data";

const ContestFeaturesSection = () => {
	return (
		<section className="w-full py-10 sm:py-14">
			<div className="col gap-8 rounded-3xl bg-white/95 p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] sm:p-10">
				<div className="col gap-3 text-slate-900">
					<p className="font-semibold text-course-contests-primary text-sm uppercase tracking-wide">
						Diferenciais da Preparação
					</p>
					<h2 className="font-bold text-2xl leading-tight sm:text-3xl">
						Uma jornada estruturada para concursos jurídicos de alta concorrência.
					</h2>
					<p className="max-w-3xl text-slate-600 leading-relaxed">
						Com metodologia direcionada e suporte acadêmico, você estuda com
						profundidade, prioriza o que importa e evolui com consistência.
					</p>
				</div>

				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{exclusiveInfos.contest.map((feature) => (
						<div
							key={feature}
							className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4"
						>
							<span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-course-contests-primary" />
							<p className="font-medium text-slate-800 text-sm leading-relaxed sm:text-base">
								{feature}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export { ContestFeaturesSection };
