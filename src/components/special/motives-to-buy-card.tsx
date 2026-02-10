interface MotivesToBuyCardProps {
	title: string;
	content: string;
}

const MotivesToBuyCard = ({ content, title }: MotivesToBuyCardProps) => {
	return (
		<div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 min-h-[140px] w-full sm:w-auto sm:min-w-[200px]">
			<div className="relative">
				<div className="bg-red-600 rounded-lg px-3 py-2 sm:px-4 sm:py-3 shadow-md">
					<h2 className="text-center font-black text-white text-lg sm:text-xl lg:text-2xl leading-tight">
						{title}
					</h2>
				</div>
			</div>
			<p className="text-center font-medium text-gray-700 text-sm sm:text-base leading-relaxed">
				{content}
			</p>
		</div>
	);
};

export { MotivesToBuyCard, type MotivesToBuyCardProps };
