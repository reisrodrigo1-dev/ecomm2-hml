'use client';

import React from 'react';
import { CheckCircle2, Zap, Award, Target } from 'lucide-react';

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Descontos de Até 60%',
      description: 'Economize significativamente em todos os nossos cursos',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: 'Acesso Imediato',
      description: 'Comece a estudar assim que confirmar seu pagamento',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: '100% Garantido',
      description: 'Garantia de satisfação ou dinheiro de volta em 7 dias',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Especialistas',
      description: 'Aprenda com os melhores professores.',
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-slate-800 to-slate-900 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Por que Aproveitar Essa Promoção?
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Reunimos o melhor da educação com os preços mais competitivos do mercado
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative"
              style={{
                animation: `slideInUp 0.8s ease-out ${index * 0.1}s both`,
              }}
            >
              <style>{`
                @keyframes slideInUp {
                  from {
                    opacity: 0;
                    transform: translateY(20px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
              `}</style>

              <div
                className={`h-full bg-gradient-to-br ${benefit.color} opacity-20 rounded-xl blur-xl group-hover:blur-2xl group-hover:opacity-30 transition-all duration-300 absolute inset-0`}
              ></div>

              <div className="relative h-full bg-slate-900/80 border border-slate-700 group-hover:border-purple-500/50 rounded-xl p-6 transition-all duration-300 backdrop-blur-sm">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${benefit.color} p-3 mb-4 text-white flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-shadow duration-300`}>
                  {benefit.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>

                {/* Border accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-b-xl"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
