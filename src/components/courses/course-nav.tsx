import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import Link from "next/link";

interface CourseNavProps {
	cards: CourseCards[];
}

const CourseNav = ({ cards }: CourseNavProps) => {
	return (
		<div className="col items-center gap-6 py-10">
			<div className="col items-center gap-2 text-center">
				<p className="font-semibold text-course-contests-primary text-sm uppercase tracking-wide">
					Escolha Seu Concurso
				</p>
				<h3 className="font-semibold text-2xl text-muted-foreground sm:text-3xl">
					Navegue pela categoria que melhor combina com seu objetivo
				</h3>
			</div>

			<div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{cards.map((item) => (
					<Link
						href={item.url}
						key={item.id}
						className="group col w-full gap-2 rounded-2xl border border-slate-200 bg-white p-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
					>
						<AspectRatio ratio={21 / 10}>
							<Image
								className="rounded-xl object-cover"
								src={item.image}
								alt={item.name}
								fill
								sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
							/>
						</AspectRatio>
						<p className="px-1 pb-1 font-semibold text-slate-700 text-sm transition-colors group-hover:text-course-contests-primary sm:text-base">
							{item.name}
						</p>
					</Link>
				))}
			</div>
		</div>
	);
};

export { CourseNav, type CourseNavProps };
