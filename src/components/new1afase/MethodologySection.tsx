import React from 'react';

const MethodologySection: React.FC = () => {
  const steps = [
    {
      tag: '1º PASSO',
      title: 'Raio-X Inicial',
      text: 'O sistema avalia seu nível atual e cria uma rota personalizada, focando no que você realmente precisa.',
      imageAlt: 'Diagnóstico Placeholder'
    },
    {
      tag: '2º PASSO',
      title: 'Aulas e PDFs',
      text: 'Aulas temáticas de 2 a 6 blocos por dia, com material de apoio completo e atualizado.',
      imageAlt: 'Conteúdo Placeholder'
    },
    {
      tag: '3º PASSO',
      title: 'Simulados e Questões',
      text: 'Banco com +2.000 questões comentadas e simulados no formato real OAB/FGV.',
      imageAlt: 'Treino Placeholder'
    }
  ];

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className={`flex flex-col md:flex-row items-center gap-8 mb-16 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            <div className="flex-1">
              <span className="inline-block bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {step.tag}
              </span>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">{step.title}</h3>
              <p className="text-lg text-slate-600">{step.text}</p>
            </div>
            <div className="flex-1">
              <div className="bg-slate-900 rounded-2xl h-64 flex items-center justify-center">
                <span className="text-white">{step.imageAlt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MethodologySection;