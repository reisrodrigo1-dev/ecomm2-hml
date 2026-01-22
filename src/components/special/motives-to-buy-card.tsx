interface MotivesToBuyCardProps {
	title: string;
	content: string;
}

const MotivesToBuyCard = ({ content, title }: MotivesToBuyCardProps) => {
	return (
		<div className="col w-37 gap-2 rounded-lg border border-muted bg-accent p-3">
			<div className="relative">
				<span className="absolute -top-5 -left-3 z-10 pl-0.5 font-bold text-3xl">
					□
				</span>
				<h2 className="relative z-30 bg-red-800 p-2 text-center font-black text-foreground text-xl">
					{title}
				</h2>
			</div>
			<p className="text-center font-semibold text-lg">{content}</p>
		</div>
	);
};

export { MotivesToBuyCard, type MotivesToBuyCardProps };
