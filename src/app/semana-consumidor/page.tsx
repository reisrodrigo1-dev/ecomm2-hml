import type { Metadata } from "next";
import HeroSection from "@/components/semana-consumidor/HeroSection";
import CountdownTimer from "@/components/semana-consumidor/CountdownTimer";
import BenefitsSection from "@/components/semana-consumidor/BenefitsSection";
import ScrollReveal from "@/components/semana-consumidor/ScrollReveal";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryIds } from "@/constants/categories-data";

export const metadata: Metadata = {
  title: "Semana do Consumidor - Descontos em Cursos Jurídicos | MeuCurso",
  description:
    "Aproveite a Semana do Consumidor (09-16 de março) com descontos de até 60% em cursos de OAB, Pós-Graduação, Concursos Públicos e muito mais!",
};

export default async function SemanaConsumidorPage() {
  return (
    <div className="flex flex-col w-full gap-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <HeroSection />

      {/* Countdown Timer */}
      <CountdownTimer />

      {/* Benefits Section */}
      <ScrollReveal direction="up" delay={0.2}>
        <BenefitsSection />
      </ScrollReveal>

      {/* Products Carousels Section */}
      <section id="categorias-promocao" className="w-full bg-gradient-to-b from-slate-900 to-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Categorias em Promoção
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore todos os cursos com as melhores ofertas da Semana do Consumidor
            </p>
          </div>

          {/* OAB Carousel */}
          <ScrollReveal direction="left" delay={0.1}>
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
                OAB - Exame de Ordem
              </h3>
              <ProductCarouselRender
                category={CategoryIds.OAB_SEMANA_CONSUMIDOR}
                categoryUrlKey="oab-1-fase"
                itemsPerView={4}
              />
            </div>
          </ScrollReveal>

          {/* Pós-Graduação Carousel */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Pós-Graduação
              </h3>
              <ProductCarouselRender
                category={CategoryIds.POS_CURSOS}
                categoryUrlKey="pos-graduacao"
                itemsPerView={4}
              />
            </div>
          </ScrollReveal>

          {/* Concursos Carousel */}
          <ScrollReveal direction="left" delay={0.3}>
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Concursos Públicos
              </h3>
              <ProductCarouselRender
                category={CategoryIds.CONT_SEMANA_CONSUMIDOR}
                categoryUrlKey="concursos-publicos"
                itemsPerView={4}
              />
            </div>
          </ScrollReveal>

          {/* Atualização e Prática Carousel */}
          <ScrollReveal direction="right" delay={0.4}>
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Atualização e Prática
              </h3>
              <ProductCarouselRender
                category={CategoryIds.PRACT_BLACK}
                categoryUrlKey="atualizacao-e-pratica"
                itemsPerView={4}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <ScrollReveal direction="up" delay={0.2}>
        <section className="w-full bg-gradient-to-r from-purple-900 via-pink-900 to-blue-900 py-20">
          <div className="w-full px-4">
            <div className="w-full flex flex-col items-center justify-center text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 max-w-5xl">
              Não Perca Essa Oportunidade!
            </h2>
            <p className="text-lg text-gray-200 mb-10 max-w-3xl">
              Semana do Consumidor válida até 16 de março de 2026. Aproveite os melhores descontos do ano e dê o próximo passo em sua carreira.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 text-lg">
                Comprar Agora
              </button>

              <a href="#categorias-promocao" className="px-8 py-4 border-2 border-purple-300 text-purple-300 font-bold rounded-lg hover:bg-purple-500/10 hover:border-purple-200 transition-all duration-300 hover:scale-105 text-lg inline-block">
                Ver Todas as Ofertas
              </a>
            </div>

            <p className="text-sm text-gray-300 mt-10">
              Acesso imediato | 100% Seguro | Parcelado em até 12x
            </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* FAQ Section */}
      <ScrollReveal direction="up" delay={0.2}>
        <section className="w-full flex-1 bg-gradient-to-b from-slate-900 to-slate-950 py-16">
          <div className="w-full px-4">
            <div className="w-full flex flex-col items-center">
            <h2 className="text-4xl font-bold text-center mb-12">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Dúvidas Frequentes
              </span>
            </h2>

            <div className="space-y-4 w-full max-w-3xl">
              {[
                {
                  question: "Até quando a promoção Semana do Consumidor é válida?",
                  answer:
                    "A promoção é válida de 09 a 16 de março de 2026. No dia 17 de março, os preços retornam aos valores regulares.",
                },
                {
                  question: "Posso combinar o desconto com cupons?",
                  answer:
                    "Sim! Você pode combinar as ofertas da Semana do Consumidor com cupons de desconto válidos e programas de fidelidade.",
                },
                {
                  question: "Como funciona o acesso aos cursos?",
                  answer:
                    "O acesso é imediato após a confirmação do pagamento. Você pode começar a estudar assim que finalizar sua matrícula!",
                },
                {
                  question: "Quais formas de pagamento são aceitas?",
                  answer:
                    "Aceitamos cartão de crédito (parcelado em até 12x) e PIX.",
                },
                {
                  question: "Há garantia de satisfação?",
                  answer:
                    "Sim! Oferecemos garantia de 100% de satisfação. Se não ficar satisfeito, devolvemos seu dinheiro em até 7 dias.",
                },
              ].map((faq, index) => (
                <details
                  key={index}
                  className="group bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-purple-500/50 transition-colors duration-300"
                >
                  <summary className="cursor-pointer font-semibold text-white flex items-center justify-between">
                    {faq.question}
                    <span className="text-gray-400 group-open:text-purple-400 transition-colors duration-300">
                      ▼
                    </span>
                  </summary>
                  <p className="text-gray-400 mt-4 text-sm">{faq.answer}</p>
                </details>
              ))}
            </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
