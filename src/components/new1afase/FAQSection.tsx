import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: "Quanto tempo tenho para acessar o curso?",
      answer: "Você tem acesso ilimitado até a data da prova da OAB 1ª Fase."
    },
    {
      question: "Há garantia de aprovação?",
      answer: "Oferecemos garantia de 30 dias. Se não ficar satisfeito, devolvemos seu dinheiro."
    },
    {
      question: "Como funciona o cronograma adaptativo?",
      answer: "O BIPE analisa seu desempenho e ajusta o estudo diariamente para focar no que você precisa."
    },
    {
      question: "Posso parcelar o pagamento?",
      answer: "Sim, em até 12x sem juros no cartão de crédito."
    },
    {
      question: "E se eu tiver dúvidas durante o curso?",
      answer: "Temos suporte com mentores especializados e fóruns de discussão."
    }
  ];

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Perguntas Frequentes</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;