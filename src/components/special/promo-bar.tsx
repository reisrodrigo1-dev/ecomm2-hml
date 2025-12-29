"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const PromoBar = () => {
	const pathname = usePathname();
	const startDate = new Date("2025-12-13T00:01:01");
	const now = new Date();

	// Não mostrar na página ano-novo
	if (pathname === "/ano-novo") return null;

	// const [timeLeft, setTimeLeft] = useState({
	// 	days: 0,
	// 	hours: 0,
	// 	minutes: 0,
	// 	seconds: 0,
	// });

	// useEffect(() => {
	// 	if (now < startDate) return;

	// 	const targetDate = new Date("2025-12-20T23:59:59");

	// 	const updateTimer = () => {
	// 		const now = new Date();
	// 		const difference = targetDate.getTime() - now.getTime();

	// 		if (difference > 0) {
	// 			const days = Math.floor(difference / (1000 * 60 * 60 * 24));
	// 			const hours = Math.floor(
	// 				(difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
	// 			);
	// 			const minutes = Math.floor(
	// 				(difference % (1000 * 60 * 60)) / (1000 * 60),
	// 			);
	// 			const seconds = Math.floor((difference % (1000 * 60)) / 1000);

	// 			setTimeLeft({ days, hours, minutes, seconds });
	// 		} else {
	// 			setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
	// 		}
	// 	};

	// 	updateTimer();
	// 	const interval = setInterval(updateTimer, 1000);

	// 	return () => clearInterval(interval);
	// }, []);

	if (now < startDate) return null;

	return (
		<div className="relative bg-linear-to-r/srgb from-[#9a121c] to-[#11868e] px-4 py-3 text-center text-white">
			<div className="flex flex-col items-center justify-center gap-4 md:flex-row">
				{/* <span className="font-bold text-lg">INICIO IMEDIATO!</span>
				<span className="text-sm md:text-base">
				Você está a uma matrícula de assumir o controle da sua aprovação! 2ª FASE OAB 45
				</span> */}
				{/* <div className="flex gap-2 text-sm">
					<span>{timeLeft.days}d</span>
					<span>{timeLeft.hours}h</span>
					<span>{timeLeft.minutes}m</span>
					<span>{timeLeft.seconds}s</span>
				</div> */}
				<Button
					asChild
					className="rounded bg-white px-4 py-2 font-semibold text-black hover:bg-gray-100"
				>
					<Link href="/cursos/cursos-oab-2fase">GARANTIR MINHA MATRÍCULA</Link>
				</Button>
			</div>
		</div>
	);
};

export { PromoBar };
