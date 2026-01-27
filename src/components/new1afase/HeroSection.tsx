import React from 'react';
import { Check, X } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="bg-white py-16 px-4 w-full">
      <div className="w-full text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
          Prepare-se para a OAB 1ª Fase com um método que{' '}
          <span className="text-red-600">realmente funciona</span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-4xl mx-auto">
          Na <span className="font-semibold text-slate-900">plataforma única do MeuCurso</span>, você estuda com <span className="font-semibold text-slate-900">conteúdo, treino e revisão</span> focados no que mais cai na prova. Turmas online e presenciais em São Paulo, com professores renomados e <span className="text-red-600">alto índice de aprovação</span>.
        </p>
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-full text-lg mb-12 transition-colors">
          Garantir Vaga Agora
        </button>
        <div className="bg-gray-200 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
          <p className="text-slate-500">Plataforma MeuCurso - Dashboard Mockup</p>
          {/* Placeholder for MeuCurso platform mockup */}
          <div className="bg-gray-300 h-64 rounded-lg mt-4"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;