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
				"rounded-md border",
				backgroundColor === "dark" && "dark",
			)}
		>
			{items.map((item, i) => (
				<AccordionItem
					value={item.title}
					key={`${item.title}-${i}`}
					className={cn("last:[&>div]:rounded-b-md")}
				>
					<AccordionTrigger
						className={cn(
							"px-5",
							backgroundColor === "dark" && "bg-white text-black",
							backgroundColor === "bright" && "bg-black text-white",
							backgroundColor === "background" && "dark:bg-neutral-800/45",
						)}
					>
						<MarkdownAccordion content={item.title} />
					</AccordionTrigger>
					<AccordionContent
						className={cn(
							"pt-3 pr-20 pl-5",
							backgroundColor === "dark" && "bg-white text-black",
							backgroundColor === "bright" && "bg-neutral-900 text-white",
							backgroundColor === "background" &&
								"bg-background dark:brightness-85",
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
