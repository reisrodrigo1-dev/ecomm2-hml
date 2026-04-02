import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { CheckoutHeader } from "@/components/checkout/checkout-header";
// import { CheckoutSteps } from "@/components/checkout/checkout-steps";
import { PaymentCard } from "@/components/payment/payment-card";
import { PaymentSuccessModal } from "@/components/payment/payment-success/payment-success-modal";
import { fetchCartItems } from "@/services/service-cart";

interface LayoutProps {
	children: ReactNode;
}

export default async function Layout({ children }: LayoutProps) {
	const header = await headers();
	const userAgent = header.get("user-agent");
	const isMobile = userAgent?.match(
		/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i,
	);

	const products = await fetchCartItems();

	if (!products.ok) return redirect("/");
	if (!products.data.Products?.length) return redirect("/");

	return (
		<div className="wrapper col min-h-screen w-full items-center justify-center gap-10 divide-y divide-accent pb-10 md:flex-row md:items-start md:justify-between md:gap-0 md:divide-y-0 [&>div]:gap-10">
			<div className="col flex-1 pb-10 md:pb-0">
				<CheckoutHeader />
				<div>{children}</div>
			</div>
			<div className="col sticky top-30 w-full flex-1 items-center md:w-auto md:items-end">
				{/* {!isMobile && <CheckoutSteps />} */}
				<PaymentCard />
			</div>
			<PaymentSuccessModal />
		</div>
	);
}
