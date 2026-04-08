import { exclusiveInfos } from "@/constants/course-data";

const PosFeaturesSection = () => {
	return (
		<section className="w-full py-10 sm:py-14">
			<div className="col gap-8 rounded-3xl bg-white/95 p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] sm:p-10">
				<div className="col gap-3 text-slate-900">
					<p className="font-semibold text-course-pos-primary text-sm uppercase tracking-wide">
						Diferenciais da Pós
					</p>
					<h2 className="font-bold text-2xl leading-tight sm:text-3xl">
						Um modelo acadêmico pensado para resultado profissional.
					</h2>
					<p className="max-w-3xl text-slate-600 leading-relaxed">
						Do conteúdo prático ao suporte com coordenação, cada etapa da
						trilha foi desenhada para acelerar sua atuação com confiança.
					</p>
				</div>

				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{exclusiveInfos.pos.map((feature) => (
						<div
							key={feature}
							className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4"
						>
							<span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-course-pos-exclusive-primary" />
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

export { PosFeaturesSection };
