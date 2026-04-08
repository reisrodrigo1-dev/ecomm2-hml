import type { Metadata } from "next";
import AuthorityBar from "@/components/new1afase/AuthorityBar";
import ChatboxWidget from "@/components/new1afase/ChatboxWidget";
import ComparisonSection from "@/components/new1afase/ComparisonSection";
import FAQSection from "@/components/new1afase/FAQSection";
import HeroSection from "@/components/new1afase/HeroSection";
import { ProductSelector } from "@/components/new1afase/ProductSelector";
import ScrollReveal from "@/components/new1afase/ScrollReveal";
import TestimonialsSection from "@/components/new1afase/TestimonialsSection";
import { TeacherCategoryRender } from "@/components/teacher/teacher-categories/teacher-category-render";
import { CategoryIds } from "@/constants/categories-data";
import { unwrap } from "@/lib/api";
import {
	getProducts,
	getSingleProductBySlug,
} from "@/services/service-products";

export const metadata: Metadata = {
	title: "New 1a Fase - MeuCurso",
	description:
		"Sua aprovação na OAB 1ª Fase com inteligência do BIPE e especialistas.",
};

export default async function New1aFasePage() {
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
			products46
				.map((p) =>
					getSingleProductBySlug(p.URLKey).then((res) =>
						unwrap(res, p as unknown as Product),
					),
				),
		),
		Promise.all(
			products47
				.map((p) =>
					getSingleProductBySlug(p.URLKey).then((res) =>
						unwrap(res, p as unknown as Product),
					),
				),
		),
		Promise.all(
			products48
				.map((p) =>
					getSingleProductBySlug(p.URLKey).then((res) =>
						unwrap(res, p as unknown as Product),
					),
				),
		),
		Promise.all(
			productsAnnual
				.map((p) =>
					getSingleProductBySlug(p.URLKey).then((res) =>
						unwrap(res, p as unknown as Product),
					),
				),
		),
	]);

	return (
		<div className="col w-full items-center justify-center gap-0">
			<ChatboxWidget />
			<HeroSection />

			<div className="col wrapper gap-10 py-16">
				<h2 className="text-center font-bold font-poppins text-4xl text-slate-900">
					Selecione a 1ª Fase da OAB que você vai fazer
				</h2>
				<ProductSelector
					products46={detailedProducts46}
					products47={detailedProducts47}
					products48={detailedProducts48}
					productsAnnual={detailedProductsAnnual}
				/>
			</div>

			<TeacherCategoryRender slug={"cronograma150diasextensivooab46online"} />

			<ScrollReveal
				direction="left"
				delay={0.3}
			>
				<AuthorityBar />
			</ScrollReveal>

			<ScrollReveal
				direction="up"
				delay={0.2}
			>
				<TestimonialsSection />
			</ScrollReveal>

			<ScrollReveal
				direction="right"
				delay={0.3}
			>
				<ComparisonSection />
			</ScrollReveal>

			<ScrollReveal
				direction="up"
				delay={0.2}
			>
				<FAQSection />
			</ScrollReveal>
		</div>
	);
}
