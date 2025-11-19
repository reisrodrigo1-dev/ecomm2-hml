"use client";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

export default function NavbarWithScroll({
	children,
}: {
	children: ReactNode;
}) {
	const [scrolled, setScrolled] = useState(false);
	const pathname = usePathname();

	const fixedNavBarPaths = ["/produto", "/diagnostico/exame"];
	const isProductPage = fixedNavBarPaths.some((path) =>
		pathname.startsWith(path),
	);

	useEffect(() => {
		// Checa posição inicial
		setScrolled(window.scrollY > 1);

		let rafId: number;
		let lastKnownScrollPosition = 0;
		let ticking = false;

		const handleScroll = () => {
			lastKnownScrollPosition = window.scrollY;

			if (!ticking) {
				rafId = window.requestAnimationFrame(() => {
					setScrolled(lastKnownScrollPosition > 1);
					ticking = false;
				});
				ticking = true;
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);
			if (rafId) cancelAnimationFrame(rafId);
		};
	}, []);

	const shouldShowFixed = !isProductPage && scrolled;
	const shouldShowRelative = isProductPage || !scrolled;

	return (
		<div className="relative flex justify-center">
			<AnimatePresence mode="wait">
				{" "}
				{shouldShowRelative && (
					<motion.header
						key="header-float"
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						transition={{ duration: 0.2 }}
						className="relative z-30 flex w-full justify-center self-center border-b bg-background py-4 backdrop-blur-lg *:text-black dark:*:text-white"
					>
						{children}
					</motion.header>
				)}
				{shouldShowFixed && (
					<motion.header
						key="header-fixed"
						initial={{ opacity: 0, scale: 0.9, y: -20 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.9, y: -20 }}
						transition={{
							type: "spring",
							stiffness: 300,
							damping: 30,
						}}
						className="fixed top-5 z-20 flex justify-center self-center rounded-full border border-popover-foreground/5 bg-popover/75 py-4 backdrop-blur-lg *:text-black dark:*:text-white"
					>
						{children}
					</motion.header>
				)}
			</AnimatePresence>
		</div>
	);
}
