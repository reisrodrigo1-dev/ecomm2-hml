import type { Metadata } from "next";
import HeroSection from "@/components/new1afase/HeroSection";
import AuthorityBar from "@/components/new1afase/AuthorityBar";
import TestimonialsSection from "@/components/new1afase/TestimonialsSection";
import ComparisonSection from "@/components/new1afase/ComparisonSection";
import FAQSection from "@/components/new1afase/FAQSection";
import ScrollReveal from "@/components/new1afase/ScrollReveal";
import ChatboxWidget from "@/components/new1afase/ChatboxWidget";
import { TeacherCategoryRender } from "@/components/teacher/teacher-categories/teacher-category-render";
import { ProductSelector } from "@/components/new1afase/ProductSelector";
import { getProducts, getSingleProductBySlug } from "@/services/service-products";
import { CategoryIds } from "@/constants/categories-data";

export const metadata: Metadata = {
  title: "New 1a Fase - MeuCurso",
  description: "Sua aprovação na OAB 1ª Fase com inteligência do BIPE e especialistas.",
};

export default async function New1aFasePage() {
  const products46 = await getProducts(CategoryIds.OAB_EXAME_46);
  const products47 = await getProducts(346 as CategoryIds).catch(() => []);

  // Buscar dados detalhados dos produtos com cronograma
  const detailedProducts46 = await Promise.all(
    products46
      .filter((p) => p.Name.toLowerCase().includes("cronograma"))
      .map(async (p) => {
        try {
          return await getSingleProductBySlug(p.URLKey);
        } catch (e) {
          return p;
        }
      })
  );

  const detailedProducts47 = await Promise.all(
    products47
      .filter((p) => p.Name.toLowerCase().includes("cronograma"))
      .map(async (p) => {
        try {
          return await getSingleProductBySlug(p.URLKey);
        } catch (e) {
          return p;
        }
      })
  );

  return (
    <div className="col w-full items-center justify-center gap-0">
      <ChatboxWidget />
      <HeroSection />

      <div className="col wrapper gap-10 py-16">
        <h2 className="text-center font-bold font-poppins text-4xl text-slate-900">
          Selecione a 1ª Fase da OAB que você vai fazer
        </h2>
        <ProductSelector products46={detailedProducts46} products47={detailedProducts47} />
      </div>

      <TeacherCategoryRender slug={"cronograma150diasextensivooab46online"} />

      <ScrollReveal direction="left" delay={0.3}>
        <AuthorityBar />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.2}>
        <TestimonialsSection />
      </ScrollReveal>

      <ScrollReveal direction="right" delay={0.3}>
        <ComparisonSection />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.2}>
        <FAQSection />
      </ScrollReveal>
    </div>
  );
}