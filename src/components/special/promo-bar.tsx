"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const PromoBar = () => {
	const startDate = new Date("2025-12-13T00:01:01");
	const now = new Date();

	const [timeLeft, setTimeLeft] = useState({
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
	});

	useEffect(() => {
		if (now < startDate) return;

		const targetDate = new Date("2025-12-20T23:59:59");

		const updateTimer = () => {
			const now = new Date();
			const difference = targetDate.getTime() - now.getTime();

			if (difference > 0) {
				const days = Math.floor(difference / (1000 * 60 * 60 * 24));
				const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
				const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
				const seconds = Math.floor((difference % (1000 * 60)) / 1000);

				setTimeLeft({ days, hours, minutes, seconds });
			} else {
				setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
			}
		};

		updateTimer();
		const interval = setInterval(updateTimer, 1000);

		return () => clearInterval(interval);
	}, []);

	if (now < startDate) {
		return null;
	}

	return (
		<div className="text-white py-3 px-4 text-center relative" style={{ background: 'linear-gradient(to right, #9a121c, #11868e)' }}>
			<div className="flex flex-col md:flex-row items-center justify-center gap-4">
				<span className="font-bold text-lg">#NOMENALISTA</span>
				<span className="text-sm md:text-base">
					ACREDITAMOS EM VOCÊ! GARANTA SUA 2ª FASE AGORA COM ATÉ 69% OFF! 
				</span>
				<div className="flex gap-2 text-sm">
					<span>{timeLeft.days}d</span>
					<span>{timeLeft.hours}h</span>
					<span>{timeLeft.minutes}m</span>
					<span>{timeLeft.seconds}s</span>
				</div>
				<Button asChild className="bg-white text-black hover:bg-gray-100 font-semibold px-4 py-2 rounded">
					<Link href="/cursos/cursos-oab-2fase">
						GARANTIR MINHA INSCRIÇÃO
					</Link>
				</Button>
			</div>
		</div>
	);
};

export { PromoBar };
