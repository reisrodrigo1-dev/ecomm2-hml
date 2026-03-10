import React from 'react';
import { ArrowRight } from 'lucide-react';

const ConectaEducaCTASection: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-red-600 to-red-800 py-16 px-4 w-full">
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-in-up {
          animation: slideInUp 0.8s ease-out 0.2s both;
        }
        
        .hover-scale {
          transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;
        }
        
        .hover-scale:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        }
      `}</style>
      
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 animate-slide-in-up">
          Quer Levar Seu Curso para a ConectaEduca?
        </h2>
        <p className="text-lg text-red-100 mb-8 max-w-2xl mx-auto animate-slide-in-up">
          Crie, venda e gerencie seus cursos com a plataforma mais completa para criadores de conteúdo. 
          <span className="text-white font-semibold"> Comece hoje, escale amanhã.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-up">
          <a
            href="https://www.conectaeduca.com.br/pitch-deck"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-red-600 hover:bg-slate-100 font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 hover-scale inline-flex items-center justify-center group"
          >
            Conhecer ConectaEduca
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20trazendo%20meu%20curso%20para%20o%20MeuCurso%20via%20ConectaEduca"
            className="bg-red-700 hover:bg-red-900 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 hover-scale inline-flex items-center justify-center"
          >
            Fale com Nossa Equipe
          </a>
        </div>

        <p className="text-red-100 text-sm mt-8">
          Consultoria gratuita • Sem compromisso • Resposta em até 2 horas úteis
        </p>
      </div>
    </section>
  );
};

export default ConectaEducaCTASection;
