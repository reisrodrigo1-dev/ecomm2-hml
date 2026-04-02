"use client";

import { memo } from "react";
import { usePathname } from "next/navigation";
import { PaymentCoupon } from "./payment-coupon";
import { PaymentDetails } from "./payment-details";
import { PaymentButton } from "@/components/payment/payment-button";

interface PaymentCardProps {
	showOnMobile?: boolean;
}

const PaymentCard = memo(({ showOnMobile = false }: PaymentCardProps) => {
	const pathname = usePathname();
	const shouldHideOnMobile = pathname === "/checkout" && !showOnMobile;

	return (
		<div
			className={`card h-max w-full max-w-80 gap-4 rounded-xl ${
				shouldHideOnMobile ? "hidden md:flex md:flex-col" : "flex flex-col"
			}`}
		>
			<PaymentDetails />
			<div className="hidden md:block">
				<PaymentCoupon renderInCheckout />
			</div>
			<PaymentButton />
		</div>
	);
});

export { PaymentCard };
