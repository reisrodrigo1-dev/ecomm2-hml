/** biome-ignore-all lint/suspicious/noArrayIndexKey: <pq sim> */
import { MarkdownAccordion } from "@/components/markdown/markdown-accordion";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface FAQProps {
	items: {
		title: string;
		content: string;
	}[];
	className?: string;
	backgroundColor?: "background" | "bright" | "dark";
}

const FAQ = ({
	items,
	className,
	backgroundColor = "background",
}: FAQProps) => {
	return (
		<Accordion
			type="multiple"
			className={cn(
				className,
				"overflow-hidden rounded-xl border",
				backgroundColor === "background" && "border-slate-200 bg-white",
				backgroundColor === "dark" && "border-slate-300 bg-white",
				backgroundColor === "bright" && "border-slate-700/70 bg-slate-900/60",
			)}
		>
			{items.map((item, i) => (
				<AccordionItem
					value={item.title}
					key={`${item.title}-${i}`}
					className={cn(
						"border-b last:border-b-0",
						backgroundColor === "bright" && "border-slate-700/70",
					)}
				>
					<AccordionTrigger
						className={cn(
							"px-5 py-4 font-semibold text-base hover:no-underline",
							backgroundColor === "dark" && "bg-white text-black",
							backgroundColor === "bright" &&
								"bg-slate-950/70 text-slate-100 hover:bg-slate-900/70",
							backgroundColor === "background" && "bg-white text-slate-900",
						)}
					>
						<MarkdownAccordion content={item.title} />
					</AccordionTrigger>
					<AccordionContent
						className={cn(
							"pt-2 pr-6 pb-5 pl-5 [&_p]:leading-relaxed",
							backgroundColor === "dark" && "bg-white text-black",
							backgroundColor === "bright" && "bg-slate-900/55 text-slate-300",
							backgroundColor === "background" && "bg-white text-slate-700",
						)}
					>
						<MarkdownAccordion content={item.content} />
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
};

export { FAQ };
