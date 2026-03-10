import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="bg-white py-16 px-4 w-full overflow-hidden">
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
        
        @keyframes shimmer {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        .animate-slide-in-down {
          animation: slideInDown 0.8s ease-out;
        }
        
        .animate-slide-in-up {
          animation: slideInUp 0.8s ease-out 0.2s both;
        }
        
        .animate-slide-in-up-delay {
          animation: slideInUp 0.8s ease-out 0.4s both;
        }
        
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
        
        .hover-scale {
          transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;
        }
        
        .hover-scale:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(239, 68, 68, 0.2);
        }
      `}</style>
      
      <div className="w-full text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 animate-slide-in-down">
          Venham para o{' '}
          <span className="text-red-600 animate-shimmer inline-block">MeuCurso</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl mx-auto animate-slide-in-up">
          Compartilhe seu conhecimento e ganhe como <span className="font-semibold text-slate-900">Professor, Tutor ou Conteudista</span> de uma das maiores plataformas educacionais do Brasil
        </p>
        <p className="text-base md:text-lg text-slate-500 max-w-3xl mx-auto animate-slide-in-up-delay">
          Alcance milhares de alunos, monetize seu expertise e escale seu negócio educacional
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
