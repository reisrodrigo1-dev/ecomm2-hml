import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { CreateCalendarForm } from "@/components/admin/calendar/create-calendar-form";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CalendarWrapper } from "@/components/calendar/calendar-wrapper";
import { Oab2CalendarSection } from "@/components/oab2/oab2-calendar-section";
import { Oab2FaqSection } from "@/components/oab2/oab2-faq-section";
import { Oab2FeaturesSection } from "@/components/oab2/oab2-features-section";
import { Oab2HeroSection } from "@/components/oab2/oab2-hero-section";
import { Oab2PlanCard } from "@/components/oab2/oab2-plan-card";
import { Oab2TestimonialsSection } from "@/components/oab2/oab2-testimonials-section";
import { ProductShowcase } from "@/components/product/product-showcase";
import { BannerId } from "@/constants/banners-data";
import { categoryEnumOAB2, recommendedCards } from "@/constants/oab2/oab2-data";
import { PageTypeEnum, calendarTable, db } from "@/db";

export const metadata: Metadata = {
	title: "OAB 2ª Fase | Curso Completo e Planos",
	description:
		"A preparação completa para a 2ª fase da OAB com método estratégico, planos para diferentes perfis e foco total em aprovação.",
};

export default async function CourseOab2Page() {
	const session = await auth();

	const calendars = await db.query.calendarTable.findMany({
		where: eq(calendarTable.pageId, PageTypeEnum.OAB_2_FASE),
	});

	return (
		<div>
			<h1 className="sr-only">OAB 2ª Fase | Curso Completo e Planos</h1>
			<BannerCarouselRender id={BannerId.OAB2} />
			<div className="col wrapper gap-12 pb-14 sm:gap-16 sm:pb-20">
				<Oab2HeroSection />

				<Oab2CalendarSection>
					{calendars.map((item) => (
						<CalendarWrapper
							key={item.id}
							title={item.name}
							calendarId={item.id}
						/>
					))}

					{session?.user.Role === "ADMIN" && (
						<CreateCalendarForm pageId={PageTypeEnum.OAB_2_FASE} />
					)}
				</Oab2CalendarSection>

				<section
					id="vitrine-oab2"
					className="scroll-mt-24"
				>
					<ProductShowcase
						mapItems={categoryEnumOAB2}
						defaultValue={categoryEnumOAB2[0].id}
						cardVariant="showcase-layout"
					/>
				</section>

				<section
					id="planos-oab2"
					className="w-full scroll-mt-24 py-2 sm:py-4"
				>
					<div className="col gap-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-8">
						<div className="col gap-2 text-slate-900">
							<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
								Comparativo de planos
							</p>
							<h2 className="font-bold text-xl leading-tight sm:text-2xl">
								Escolha o formato ideal para sua jornada na 2ª fase
							</h2>
						</div>

						<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
							{recommendedCards.map((item) => (
								<Oab2PlanCard
									key={item.id}
									item={item}
								/>
							))}
						</div>
					</div>
				</section>

				<Oab2FeaturesSection />

				<Oab2TestimonialsSection />
				<Oab2FaqSection />
			</div>
		</div>
	);
}
