import { cn } from "@/lib/utils";

const RecomendationCard = ({
	content,
	courseName,
	subtitle,
	title,
	recommended,
	recommendedText = "RECOMENDADO",
}: RecomendationCard) => {
	return (
		<div className="col relative min-h-full gap-5 rounded-lg border pb-2 font-poppins">
			{recommended && (
				<div className="absolute top-[-10] right-[-10] rounded-lg border border-black bg-linear-to-r from-[#F58B50] to-[#834DE0] px-1 text-center text-white">
					<p className="font-black">{recommendedText}</p>
				</div>
			)}

			<div className="col center min-h-36 rounded-md border border-black bg-[#F1EFEB] p-2 text-center">
				<h3 className="col text-2xl uppercase">
					<span className="font-bold text-neutral-800">{courseName}</span>
					<span className="font-medium text-neutral-700">{title}</span>
				</h3>
			</div>
			<div
				className={cn(
					"flex items-center justify-center px-2 py-1 text-center text-neutral-800",
					recommended ? "bg-[#FADC80]" : "bg-[#F1EFEB]",
				)}
			>
				<p className="max-w-70 font-medium">{subtitle}</p>
			</div>
			<div className="col h-full gap-3">
				{content.map((item) => (
					<span
						key={item.text}
						className={cn(
							"flex w-full max-w-75 gap-3 px-4",
							item.hightlighted && "#FADC80",
						)}
					>
						<p>{item.emoji}</p>
						<p>{item.text}</p>
					</span>
				))}
			</div>
		</div>
	);
};

export { RecomendationCard };
