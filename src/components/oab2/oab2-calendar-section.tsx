"use client";

import { useState, type ReactNode } from "react";

interface Oab2CalendarSectionProps {
	children: ReactNode;
}

const Oab2CalendarSection = ({ children }: Oab2CalendarSectionProps) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<section
			id="calendario-oab2"
			className="w-full scroll-mt-24 py-2 sm:py-4"
		>
			<div className="col gap-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-8">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="col gap-2 text-slate-900">
						<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
							CALENDÁRIO 2ª FASE OAB
						</p>
						<h2 className="font-bold text-xl leading-tight sm:text-2xl">
							Organize sua preparação com o calendário oficial
						</h2>
					</div>

					<button
						type="button"
						onClick={() => setIsOpen((prev) => !prev)}
						className="inline-flex h-11 items-center justify-center rounded-lg bg-red-600 px-5 font-semibold text-sm text-white transition-colors hover:bg-red-700"
					>
						{isOpen ? "Fechar calendário" : "Abrir calendário"}
					</button>
				</div>

				{isOpen && <div className="col items-center justify-center gap-6">{children}</div>}
			</div>
		</section>
	);
};

export { Oab2CalendarSection, type Oab2CalendarSectionProps };
