"use client";

import { useState } from "react";
import { toast } from "sonner";

interface DiscountCardProps {
	title: string;
	subtitle?: string;
	discount: string;
	coupon: string;
	icon: string;
	installments?: string;
}

const DiscountCard = ({
	title,
	subtitle,
	discount,
	coupon,
	icon,
	installments,
}: DiscountCardProps) => {
	const [copied, setCopied] = useState(false);

	const copyCoupon = async () => {
		try {
			await navigator.clipboard.writeText(coupon);
			toast.success(`Cupom copiado: ${coupon}`);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			toast.error("Erro ao copiar cupom");
		}
	};

	return (
		<div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-amber-500/30">
			<h3 className="text-white font-bold text-lg mb-3 uppercase">{title}</h3>
			<p
				className="text-amber-300 text-sm mb-2"
				dangerouslySetInnerHTML={{
					__html: discount.replace(/R\$ (\d+)/g, "R$ <strong>$1</strong>"),
				}}
			/>
			{subtitle && (
				<p
					className="text-amber-300 text-sm mb-3 border-t border-gray-600 pt-2"
					dangerouslySetInnerHTML={{
						__html: subtitle.replace(/R\$ (\d+)/g, "R$ <strong>$1</strong>"),
					}}
				/>
			)}
			<div className="flex items-center gap-2">
				<span className="text-gray-300 text-sm">🎟️ Cupom:</span>
				<button
					onClick={copyCoupon}
					className={`font-bold px-3 py-1 rounded-md text-sm transition-colors cursor-pointer ${
						copied
							? "bg-green-500 text-white"
							: "bg-amber-500 hover:bg-amber-600 text-black"
					}`}
				>
					{coupon}
				</button>
			</div>
		</div>
	);
};

export { DiscountCard };
