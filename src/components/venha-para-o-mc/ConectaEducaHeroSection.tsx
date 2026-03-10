import React from 'react';

const ConectaEducaHeroSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 px-4 w-full overflow-hidden">
      <style>{`
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-30px); 
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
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
        
        .animate-slide-in-down {
          animation: slideInDown 0.8s ease-out;
        }
        
        .animate-slide-in-up {
          animation: slideInUp 0.8s ease-out 0.2s both;
        }
      `}</style>
      
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 animate-slide-in-down">
          Já é Criador de Conteúdo?
        </h2>
        <p className="text-lg md:text-xl text-slate-300 mb-8 animate-slide-in-up">
          Conheça a <span className="font-semibold text-white">ConectaEduca</span> — a plataforma completa que integra criação de cursos, gestão de eventos, vendas automáticas e área do aluno. <span className="text-red-400">Tudo em um único lugar</span>.
        </p>
        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto animate-slide-in-up">
          Expanda seu alcance, escale seu negócio educacional e monetize seu expertise com 90% de automação
        </p>
      </div>
    </section>
  );
};

export default ConectaEducaHeroSection;
