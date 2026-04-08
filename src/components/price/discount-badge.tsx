import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

interface DiscountBadgeProps {
	specialPrice: number;
	price: number;
	isPmg: boolean;
	useAteOff?: boolean;
	className?: string;
}

const DiscountBadge = ({
	isPmg,
	price,
	className,
	specialPrice,
	useAteOff = false,
}: DiscountBadgeProps) => {
	const discount = (((specialPrice - price) / price) * 100 * -1).toFixed();

	if (price <= 0) return null;

	return (
		<Badge className={cn(className, "bg-accent-primary")}>
			{useAteOff && `Até ${discount}% OFF`}
			{isPmg && (
				<span className={cn(useAteOff && "hidden")}>
					<strong>A partir de</strong> {discount} OFF*{" "}
				</span>
			)}
			{!isPmg && !useAteOff && `${discount}% OFF`}
		</Badge>
	);
};

export { DiscountBadge, type DiscountBadgeProps };
