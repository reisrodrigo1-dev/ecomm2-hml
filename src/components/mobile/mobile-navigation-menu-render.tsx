"use client";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { getCourseInfos } from "@/services/service-categories";

interface MobileNavigationMenuRenderProps {
	onNavigate?: () => void;
}

const MobileNavigationMenuRender = (props: MobileNavigationMenuRenderProps) => {
	const { onNavigate } = props;
	const {
		data: courses,
		isLoading,
		isError,
		error,
	} = useQuery({
		queryKey: ["course-info"],
		queryFn: async () => (await getCourseInfos()).data,
	});

	return (
		<div className="max-h-175 min-h-50 overflow-y-scroll">
			{isError && error.message}
			{isLoading && (
				<SpinnerGapIcon
					className="animate-spin"
					size={20}
				/>
			)}
			<Accordion
				type="single"
				collapsible
			>
				{courses?.map((item) => {
					// Se não tem filhos, renderiza como Link direto
					if (item.ChildCategory.length <= 0) {
						return (
							<Link
								key={item.id}
								href={`/categorias/${item.UrlKey}`}
								className="block w-full border-b"
								onClick={onNavigate}
							>
								<div className="w-full p-4">
									<h4 className="text-start font-semibold">{item.text}</h4>
								</div>
							</Link>
						);
					}

					// Se tem filhos, renderiza como AccordionItem
					return (
						<AccordionItem
							value={item.id.toString()}
							className="w-full justify-between border-b"
							key={item.id}
						>
							<AccordionTrigger className="classNameHeader w-full p-4 hover:no-underline">
								<h4 className="text-start font-semibold">{item.text}</h4>
							</AccordionTrigger>
							<AccordionContent className="col w-full items-start divide-y-2">
								<Link
									href={item.URL || `/categorias/${item.UrlKey}`}
									className="block w-full"
									onClick={onNavigate}
								>
									<h5 className="p-2 px-4 font-semibold text-blue-600">
										Ver tudo
									</h5>
								</Link>
								{item.ChildCategory.map((product) => (
									<Link
										key={product.id}
										href={`/categorias/${product.UrlKey}`}
										className="block w-full"
										onClick={onNavigate}
									>
										<h5 className="p-2 px-4 font-semibold text-blue-600">
											Ver tudo
										</h5>
									</Link>
								))}
							</AccordionContent>
						</AccordionItem>
					);
				})}
			</Accordion>
		</div>
	);
};

export { MobileNavigationMenuRender, type MobileNavigationMenuRenderProps };
