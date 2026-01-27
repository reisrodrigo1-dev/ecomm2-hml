import type { Metadata } from "next";
import HeroSection from "@/components/new1afase/HeroSection";
import ProductSelectionSection from "@/components/new1afase/ProductSelectionSection";
import AuthorityBar from "@/components/new1afase/AuthorityBar";
import TestimonialsSection from "@/components/new1afase/TestimonialsSection";
import ComparisonSection from "@/components/new1afase/ComparisonSection";
import FAQSection from "@/components/new1afase/FAQSection";
import ScrollReveal from "@/components/new1afase/ScrollReveal";

export const metadata: Metadata = {
  title: "New 1a Fase - MeuCurso",
  description: "Sua aprovação na OAB 1ª Fase com inteligência do BIPE e especialistas.",
};

export default function New1aFasePage() {
  return (
    <div className="col w-full items-center justify-center gap-0">
      <HeroSection />
      
      <ScrollReveal direction="up" delay={0.2}>
        <ProductSelectionSection />
      </ScrollReveal>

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