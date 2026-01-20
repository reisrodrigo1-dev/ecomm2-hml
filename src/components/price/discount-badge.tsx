import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

interface DiscountBadgeProps {
	specialPrice: number;
	price: number;
	isPmg: boolean;
	className?: string;
}

const DiscountBadge = ({
	isPmg,
	price,
	className,
	specialPrice,
}: DiscountBadgeProps) => {
	const discount = (((specialPrice - price) / price) * 100 * -1).toFixed();

	if (price <= 0) return null;

	return (
		<Badge className={cn(className, "bg-accent-primary")}>
			{isPmg && (
				<span>
					<strong>A partir de</strong> {discount} OFF*{" "}
				</span>
			)}
			{!isPmg && `${discount}% OFF`}
		</Badge>
	);
};

export { DiscountBadge, type DiscountBadgeProps };
