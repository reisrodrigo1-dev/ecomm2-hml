import type { ReactElement } from "react";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "../ui/tooltip";

interface CustomTooltipProps {
	children: ReactElement;
	content: string;
}

const CustomTooltip = ({ children, content }: CustomTooltipProps) => {
	return (
		<TooltipProvider delayDuration={100}>
			<Tooltip>
				<TooltipTrigger asChild>{children}</TooltipTrigger>
				<TooltipContent
					arrow={false}
					className="max-w-75 rounded-lg border-none bg-[#2B3445]/80 shadow-none"
				>
					{content}
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
};

export { CustomTooltip, type CustomTooltipProps };
