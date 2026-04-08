import { cn } from "@/lib/utils";

interface Oab2PlanCardProps {
	item: RecomendationCard;
}

const Oab2PlanCard = ({ item }: Oab2PlanCardProps) => {
	return (
		<article
			className={cn(
				"group relative col min-h-full overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
				item.recommended
					? "border-course-oab-primary/45 bg-gradient-to-b from-red-50 to-white"
					: "border-slate-200 bg-white",
			)}
		>
			<div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-orange-400 to-violet-500 opacity-80" />

			{item.recommended && (
				<div className="absolute right-3 top-3 rounded-full border border-red-200 bg-red-100 px-2 py-1 font-bold text-[10px] text-red-700 uppercase tracking-wide">
					{item.recommendedText ?? "Recomendado"}
				</div>
			)}

			<div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-center">
				<p className="font-semibold text-slate-500 text-[11px] uppercase tracking-[0.2em]">
					Plano
				</p>
				<h3 className="mt-2 break-words font-bold text-slate-900 text-base uppercase leading-tight sm:text-lg">
					{item.courseName}
				</h3>
				<p className="break-words font-semibold text-course-oab-primary text-xs uppercase sm:text-sm">
					{item.title}
				</p>
			</div>

			<p
				className={cn(
					"mt-3 rounded-lg px-3 py-2 text-center font-medium text-xs",
					item.recommended
						? "bg-red-100/70 text-red-800"
						: "bg-slate-100 text-slate-700",
				)}
			>
				{item.subtitle}
			</p>

			<div className="col mt-3 h-full gap-1.5">
				{item.content.map((feature) => (
					<div
						key={feature.text}
						className={cn(
							"flex items-start gap-2 rounded-md px-1.5 py-1 text-xs transition-colors group-hover:bg-slate-50",
							feature.hightlighted && "bg-red-50 text-red-800",
						)}
					>
						<span className="mt-0.5 text-red-600">{feature.emoji}</span>
						<span className="text-slate-700 leading-snug">{feature.text}</span>
					</div>
				))}
			</div>
		</article>
	);
};

export { Oab2PlanCard };
