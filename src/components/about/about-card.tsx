import Image from "next/image";

interface AboutCardProps {
	title: string;
	text: string;
	image: string;
}

const AboutCard = ({ text, title, image }: AboutCardProps) => {
	return (
		<div className="col items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
			<Image
				className="size-24"
				alt={title}
				src={image}
				width={120}
				height={120}
			/>
			<h3 className="font-semibold text-2xl text-accent-primary">{title}</h3>
			<p className="text-slate-700 text-sm leading-relaxed">{text}</p>
		</div>
	);
};

export { AboutCard, type AboutCardProps };
