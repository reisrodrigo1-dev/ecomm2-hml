import React from 'react';
import { Users, BookOpen, Lightbulb, Check } from 'lucide-react';

interface OpportunitiesData {
  type: 'professor' | 'tutor' | 'conteudista';
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
}

const CreatorsOpportunitiesSection: React.FC = () => {
  const opportunities: OpportunitiesData[] = [
    {
      type: 'professor',
      title: 'Professor',
      description: 'Lecione em turmas online ou presenciais com apoio técnico completo',
      icon: <Users className="w-10 h-10 text-red-600" />,
      benefits: [
        'Lecione ao vivo ou em aulas gravadas',
        'Suporte administrativo incluso',
        'Acesso a ferramentas de avaliação',
        'Comunidade de professores'
      ]
    },
    {
      type: 'tutor',
      title: 'Tutor',
      description: 'Ofereça mentorias, plantões de dúvidas e acompanhamento individual',
      icon: <BookOpen className="w-10 h-10 text-red-600" />,
      benefits: [
        'Agenda flexível de atendimentos',
        'Comunicação direta com alunos',
        'Ferramentas de gestão de sessões',
        'Certificado de tutoria ao aluno'
      ]
    },
    {
      type: 'conteudista',
      title: 'Conteudista',
      description: 'Crie materiais, apostilas, vídeos e conteúdo multimídia inovador',
      icon: <Lightbulb className="w-10 h-10 text-red-600" />,
      benefits: [
        'Ferramentas de criação integradas',
        'Editor de conteúdo completo',
        'Disponibilize seu trabalho para venda',
        'Remuneração por acesso'
      ]
    }
  ];

  return (
    <section className="bg-slate-50 py-16 px-4 w-full">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4">
          Escolha Sua Forma de<span className="text-red-600"> Contribuir</span>
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-3xl mx-auto">
          Na plataforma MeuCurso, você encontra a forma perfeita para compartilhar seu conhecimento e monetizar sua expertise
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {opportunities.map((opp, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="mb-6 flex justify-center">
                {opp.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">
                {opp.title}
              </h3>
              <p className="text-slate-600 text-center mb-6">
                {opp.description}
              </p>
              <div className="space-y-3">
                {opp.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreatorsOpportunitiesSection;
