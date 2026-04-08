import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { CreateCalendarForm } from "@/components/admin/calendar/create-calendar-form";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CalendarWrapper } from "@/components/calendar/calendar-wrapper";
import { Oab1CalendarSection } from "@/components/oab1/oab1-calendar-section";
import { Oab1FeaturesSection } from "@/components/oab1/oab1-features-section";
import { Oab1HeroSection } from "@/components/oab1/oab1-hero-section";
import { ProductSelector } from "@/components/new1afase/ProductSelector";
import { ProductShowcase } from "@/components/product/product-showcase";
import { TeacherCategoryRender } from "@/components/teacher/teacher-categories/teacher-category-render";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds } from "@/constants/categories-data";
import { categoryEnumEvents } from "@/constants/oab/oab-data";
import { PageTypeEnum, calendarTable, db } from "@/db";
import { unwrap } from "@/lib/api";
import { getProducts, getSingleProductBySlug } from "@/services/service-products";

export const metadata: Metadata = {
	title: "OAB 1ª Fase | Preparação Completa e Cursos",
	description:
		"A preparação completa para a 1ª fase da OAB com metodologia estratégica, cronograma inteligente e foco total em aprovação.",
};

export default async function CourseOab1Page() {
	const session = await auth();

	const calendars = await db.query.calendarTable.findMany({
		where: eq(calendarTable.pageId, PageTypeEnum.OAB_1_FASE),
	});

	const [res46, res47, res48, resAnnual] = await Promise.all([
		getProducts(CategoryIds.OAB_EXAME_46),
		getProducts(CategoryIds.OAB_EXAME_47),
		getProducts(CategoryIds.OAB_EXAME_48),
		getProducts(CategoryIds.OAB_ASS),
	]);

	const products46 = unwrap(res46, []);
	const products47 = unwrap(res47, []);
	const products48 = unwrap(res48, []);
	const productsAnnual = unwrap(resAnnual, []);

	const [detailedProducts46, detailedProducts47, detailedProducts48, detailedProductsAnnual] = await Promise.all([
		Promise.all(
			products46.map((item) =>
				getSingleProductBySlug(item.URLKey).then((res) =>
					unwrap(res, item as unknown as Product),
				),
			),
		),
		Promise.all(
			products47.map((item) =>
				getSingleProductBySlug(item.URLKey).then((res) =>
					unwrap(res, item as unknown as Product),
				),
			),
		),
		Promise.all(
			products48.map((item) =>
				getSingleProductBySlug(item.URLKey).then((res) =>
					unwrap(res, item as unknown as Product),
				),
			),
		),
		Promise.all(
			productsAnnual.map((item) =>
				getSingleProductBySlug(item.URLKey).then((res) =>
					unwrap(res, item as unknown as Product),
				),
			),
		),
	]);

	return (
		<div className="col w-full items-center">
			<h1 className="sr-only">
				OAB 1ª Fase | Preparação Completa e Cursos
			</h1>
			<BannerCarouselRender id={BannerId.OAB1} />
			<div className="col wrapper gap-12 pb-14 sm:gap-16 sm:pb-20">
				<Oab1HeroSection />

				<Oab1CalendarSection>
					{calendars.map((item) => (
						<CalendarWrapper
							key={item.id}
							title={item.name}
							calendarId={item.id}
						/>
					))}

					{session?.user.Role === "ADMIN" && (
						<CreateCalendarForm pageId={PageTypeEnum.OAB_1_FASE} />
					)}
				</Oab1CalendarSection>

				<section
					id="cursos-oab1"
					className="w-full scroll-mt-24"
				>
					<div className="col gap-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-8">
						<div className="col gap-2 text-slate-900">
							<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
								Vitrine de cursos
							</p>
							<h2 className="font-bold text-xl leading-tight sm:text-2xl">
								Escolha o formato ideal para sua jornada na 1ª fase
							</h2>
						</div>

						<ProductSelector
							products46={detailedProducts46}
							products47={detailedProducts47}
							products48={detailedProducts48}
							productsAnnual={detailedProductsAnnual}
						/>
					</div>
				</section>

				<Oab1FeaturesSection />

				<section
					id="professores-oab1"
					className="w-full scroll-mt-24"
				>
					<TeacherCategoryRender slug={"cronograma150diasextensivooab46online"} />
				</section>

				<section className="w-full py-2 sm:py-4">
					<div className="col gap-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_18px_50px_-35px_rgba(15,23,42,0.45)] sm:p-8">
						<div className="col gap-2 text-slate-900">
							<p className="font-semibold text-course-oab-primary text-xs uppercase tracking-wide sm:text-sm">
								Eventos
							</p>
							<h2 className="font-bold text-xl leading-tight sm:text-2xl">
								Aulas e eventos especiais para potencializar sua preparação
							</h2>
						</div>
						<ProductShowcase
							mapItems={categoryEnumEvents}
							defaultValue={categoryEnumEvents[0].id}
						/>
					</div>
				</section>
			</div>
		</div>
	);
}
