interface MotivesToBuyCardProps {
	title: string;
	content: string;
}

const MotivesToBuyCard = ({ content, title }: MotivesToBuyCardProps) => {
	return (
		<div className="flex min-h-35 w-full flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl sm:w-auto sm:min-w-[200px] sm:p-6">
			<div className="relative">
				<div className="rounded-lg bg-red-600 px-3 py-2 shadow-md sm:px-4 sm:py-3">
					<h2 className="text-center font-black text-lg text-white leading-tight sm:text-xl lg:text-2xl">
						{title}
					</h2>
				</div>
			</div>
			<p className="text-center font-medium text-gray-700 text-sm leading-relaxed sm:text-base">
				{content}
			</p>
		</div>
	);
};

export { MotivesToBuyCard, type MotivesToBuyCardProps };
