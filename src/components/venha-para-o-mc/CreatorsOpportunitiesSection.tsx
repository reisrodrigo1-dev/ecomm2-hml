import React from 'react';
import { Users, BookOpen, Lightbulb, Check, ArrowRight } from 'lucide-react';

interface OpportunitiesData {
  type: 'professor' | 'tutor' | 'conteudista';
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
  formUrl?: string;
}

interface CreatorsOpportunitiesSectionProps {
  professorFormUrl?: string;
  conteudistasFormUrl?: string;
  criadorFormUrl?: string;
}

const CreatorsOpportunitiesSection: React.FC<CreatorsOpportunitiesSectionProps> = ({
  professorFormUrl,
  conteudistasFormUrl,
  criadorFormUrl
}) => {
  const opportunities: OpportunitiesData[] = [
    {
      type: 'professor',
      title: 'Professor',
      description: 'Lecione em diferentes formatos e níveis educacionais',
      icon: <Users className="w-10 h-10 text-red-600" />,
      benefits: [
        'Aulas em cursos livres',
        'Aulas em cursos de pós-graduação',
        'Aulas em cursos de graduação (Direito, Educação e Gestão)',
        'Aulas em preparatórios para OAB e Concursos Públicos'
      ],
      formUrl: professorFormUrl
    },
    {
      type: 'tutor',
      title: 'Tutores e Conteudistas',
      description: 'Ofereça apoio e crie conteúdo de qualidade',
      icon: <BookOpen className="w-10 h-10 text-red-600" />,
      benefits: [
        'Apoio aos alunos (dúvidas e acompanhamento)',
        'Gravações de conteúdo',
        'Produção de materiais de aulas'
      ],
      formUrl: conteudistasFormUrl
    },
    {
      type: 'conteudista',
      title: 'Produtores de Cursos Autônomos',
      description: 'Venda seus cursos e potencialize seu alcance',
      icon: <Lightbulb className="w-10 h-10 text-red-600" />,
      benefits: [
        'Cursos e ebooks já produzidos',
        'Divulgação para a base de alunos MeuCurso',
        'Traga seu curso para a Plataforma de vendas e potencialize suas vendas'
      ],
      formUrl: criadorFormUrl
    }
  ];

  return (
    <section className="bg-slate-50 py-16 px-4 w-full">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4">
          Conheça as Oportunidades
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-3xl mx-auto">
          Escolha o formato que mais se adequa ao seu perfil e comece a compartilhar seu conhecimento
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {opportunities.map((opp, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between h-full"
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
              <div className="space-y-3 mb-8">
                {opp.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              
              {opp.formUrl && (
                <a
                  href={opp.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  Fazer Cadastro
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreatorsOpportunitiesSection;
