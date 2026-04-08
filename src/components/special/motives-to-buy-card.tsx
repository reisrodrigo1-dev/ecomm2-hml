interface MotivesToBuyCardProps {
	title: string;
	content: string;
	accentClassName?: string;
	chipClassName?: string;
}

const MotivesToBuyCard = ({
	content,
	title,
	accentClassName = "bg-red-600",
	chipClassName = "bg-red-600",
}: MotivesToBuyCardProps) => {
	return (
		<div className="relative flex min-h-44 w-full min-w-[250px] snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-[0_18px_50px_-35px_rgba(15,23,42,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-28px_rgba(15,23,42,0.45)] md:min-w-0 sm:p-6">
			<div
				className={`absolute top-0 left-1/2 h-1.5 w-14 -translate-x-1/2 rounded-b-full ${accentClassName}`}
			/>
			<div className={`rounded-xl px-4 py-2 shadow-md sm:px-5 sm:py-2.5 ${chipClassName}`}>
				<p className="font-black text-3xl text-white leading-none sm:text-4xl">
					{title}
				</p>
			</div>
			<p className="max-w-[22ch] font-medium text-slate-600 text-sm leading-relaxed sm:text-base">
				{content}
			</p>
		</div>
	);
};

export { MotivesToBuyCard, type MotivesToBuyCardProps };
