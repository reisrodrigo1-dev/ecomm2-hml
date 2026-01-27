import type { Metadata } from "next";
import HeroSection from "@/components/new1afase/HeroSection";
import ProductSelectionSection from "@/components/new1afase/ProductSelectionSection";
import AuthorityBar from "@/components/new1afase/AuthorityBar";
import TestimonialsSection from "@/components/new1afase/TestimonialsSection";
import ComparisonSection from "@/components/new1afase/ComparisonSection";
import FAQSection from "@/components/new1afase/FAQSection";

export const metadata: Metadata = {
  title: "New 1a Fase - MeuCurso",
  description: "Sua aprovação na OAB 1ª Fase com inteligência do BIPE e especialistas.",
};

export default function New1aFasePage() {
  return (
    <div className="col w-full items-center justify-center gap-0">
      <HeroSection />
      <ProductSelectionSection />
      <AuthorityBar />
      <TestimonialsSection />
      <ComparisonSection />
      <FAQSection />
    </div>
  );
}