import type { Metadata } from "next";
import HeroSection from "@/components/venha-para-o-mc/HeroSection";
import VideoSection from "@/components/venha-para-o-mc/VideoSection";
import CreatorsOpportunitiesSection from "@/components/venha-para-o-mc/CreatorsOpportunitiesSection";
import RegistrationForm from "@/components/venha-para-o-mc/RegistrationForm";
// import ConectaEducaHeroSection from "@/components/venha-para-o-mc/ConectaEducaHeroSection";
// import ConectaEducaComparisonSection from "@/components/venha-para-o-mc/ConectaEducaComparisonSection";
// import ConectaEducaBenefitsSection from "@/components/venha-para-o-mc/ConectaEducaBenefitsSection";
// import ConectaEducaCTASection from "@/components/venha-para-o-mc/ConectaEducaCTASection";
import ScrollReveal from "@/components/new1afase/ScrollReveal";

export const metadata: Metadata = {
  title: "Venham para o MeuCurso - Crie e Venda Seus Cursos Online",
  description: "Seja Professor, Tutor ou Conteudista no MeuCurso. Compartilhe seu conhecimento, alcance milhares de alunos e monetize sua expertise com a plataforma mais completa de educação online do Brasil.",
};

export default function VenhaParaoMCPage() {
  // URLs dos formulários Google Forms integrados
  const professorFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSd2MccpFrNnB6xCu5HS17QXOSG9fratcdsmBUsHwlJcYzti-g/viewform?embedded=true";
  const conteudistasFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSd2MccpFrNnB6xCu5HS17QXOSG9fratcdsmBUsHwlJcYzti-g/viewform?embedded=true";
  const criadorFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSepfB5a6licsCvqLqbOvPSWiRE80XirK9jYrLdBUykr2xa9dA/viewform?embedded=true";

  return (
    <div className="col w-full items-center justify-center gap-0">
      {/* PARTE 1: OPORTUNIDADE DE CRIADORES */}
      
      <HeroSection />

      <ScrollReveal direction="up" delay={0.2}>
        <VideoSection />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.2}>
        <CreatorsOpportunitiesSection 
          professorFormUrl={professorFormUrl}
          conteudistasFormUrl={conteudistasFormUrl}
          criadorFormUrl={criadorFormUrl}
        />
      </ScrollReveal>

      <ScrollReveal direction="down" delay={0.2}>
        <RegistrationForm 
          formUrl={professorFormUrl}
          formUrl2={criadorFormUrl}
        />
      </ScrollReveal>

      {/* DIVISOR VISUAL */}
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent my-0" />

      {/* PARTE 2: CONECTAEDUCA - COMENTADO */}
      {/* 
      <ScrollReveal direction="up" delay={0.2}>
        <ConectaEducaHeroSection />
      </ScrollReveal>

      <ScrollReveal direction="left" delay={0.3}>
        <ConectaEducaComparisonSection />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.2}>
        <ConectaEducaBenefitsSection />
      </ScrollReveal>

      <ScrollReveal direction="down" delay={0.2}>
        <ConectaEducaCTASection />
      </ScrollReveal>
      */}
    </div>
  );
}
