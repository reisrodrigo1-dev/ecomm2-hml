import { Star } from "lucide-react";
import {
	Carousel,
	CarouselContent,
	CarouselDotsButtons,
	CarouselItem,
} from "@/components/ui/carousel";

const testimonials = [
	{
		id: 1,
		text: "A metodologia foi certeira. Entrei inseguro e fui para a prova com estratégia.",
		author: "Aluno MeuCurso",
		role: "2ª fase OAB",
	},
	{
		id: 2,
		text: "Os simulados com feedback mudaram minha forma de escrever peça e responder questões.",
		author: "Aluna MeuCurso",
		role: "2ª fase OAB",
	},
	{
		id: 3,
		text: "Consegui organizar estudo e revisão com constância, sem desperdiçar energia.",
		author: "Aluno MeuCurso",
		role: "2ª fase OAB",
	},
];

const Oab2TestimonialsSection = () => {
	return (
		<section className="w-full py-3 sm:py-5">
			<div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-8">
				<div className="col gap-2 text-slate-900">
					<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
						Prova social
					</p>
					<h2 className="font-bold text-xl leading-tight sm:text-2xl">
						Quem passou pela 2ª fase com o MeuCurso
					</h2>
				</div>

				<Carousel
					opts={{ align: "start", skipSnaps: true }}
					className="mt-5"
				>
					<CarouselContent>
						{testimonials.map((item) => (
							<CarouselItem
								key={item.id}
								className="basis-full md:basis-1/2"
							>
								<div className="col h-full gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
									<div className="flex gap-1 text-red-500">
										{Array.from({ length: 5 }).map((_, idx) => (
											<Star
												key={`${item.id}-${idx}`}
												className="h-4 w-4 fill-current"
											/>
										))}
									</div>
									<p className="text-slate-700 text-sm leading-relaxed sm:text-base">
										{item.text}
									</p>
									<div className="mt-auto">
										<p className="font-semibold text-slate-900 text-sm sm:text-base">
											{item.author}
										</p>
										<p className="text-slate-500 text-xs sm:text-sm">{item.role}</p>
									</div>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<div className="mt-4 flex items-center justify-center">
						<CarouselDotsButtons multiple />
					</div>
				</Carousel>
			</div>
		</section>
	);
};

export { Oab2TestimonialsSection };
