import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { oab1FaqData } from "@/constants/oab1/oab1-faq-data";

const Oab1FaqSection = () => {
	return (
		<section className="w-full py-3 sm:py-5">
			<div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-8">
				<div className="col gap-2 text-slate-900">
					<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
						Perguntas frequentes
					</p>
					<h2 className="font-bold text-xl leading-tight sm:text-2xl">
						Dúvidas comuns sobre a preparação para a 1ª fase
					</h2>
				</div>

				<Accordion
					type="single"
					collapsible
					className="mt-4"
				>
					{oab1FaqData.map((item, index) => (
						<AccordionItem
							key={item.question}
							value={`item-${index}`}
						>
							<AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline">
								{item.question}
							</AccordionTrigger>
							<AccordionContent className="text-slate-600 text-sm sm:text-base">
								{item.answer}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	);
};

export { Oab1FaqSection };
