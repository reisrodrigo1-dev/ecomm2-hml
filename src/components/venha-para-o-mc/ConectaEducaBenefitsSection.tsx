import React from 'react';
import { Zap, Cpu, TrendingUp, Cpu as ProcessorIcon } from 'lucide-react';

interface BenefitData {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ConectaEducaBenefitsSection: React.FC = () => {
  const benefits: BenefitData[] = [
    {
      title: 'Sistema Proprietário',
      description: 'Desenvolvido especificamente para criadores de conteúdo educacional. Não é template genérico, é feito por educadores para educadores.',
      icon: <Cpu className="w-10 h-10 text-red-600" />
    },
    {
      title: 'Zero Configuração',
      description: 'Você foca no seu conteúdo. O sistema cuida de vendas, entregas, relacionamento e todo o operacional automaticamente.',
      icon: <Zap className="w-10 h-10 text-red-600" />
    },
    {
      title: '90% Automação',
      description: 'Pagamentos processados, acessos liberados, alunos gerenciados e suporte entregue automaticamente 24/7.',
      icon: <ProcessorIcon className="w-10 h-10 text-red-600" />
    },
    {
      title: 'Escalabilidade',
      description: 'Crescimento sustentável do seu negócio. Quanto mais alunos, menos esforço manual. Processos não automatizados são coisa do passado.',
      icon: <TrendingUp className="w-10 h-10 text-red-600" />
    }
  ];

  return (
    <section className="bg-white py-16 px-4 w-full">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4">
          Por que<span className="text-red-600"> ConectaEduca</span> é Diferente
        </h2>
        <p className="text-center text-slate-600 mb-12 max-w-3xl mx-auto">
          A plataforma foi criada por educadores que vivem as dores reais do mercado de educação online
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Key Stats */}
        <div className="mt-16 bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-red-600">90%</div>
              <p className="text-slate-600 mt-2">Automação</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-red-600">100%</div>
              <p className="text-slate-600 mt-2">Controle Criativo</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-3xl md:text-4xl font-bold text-red-600">24/7</div>
              <p className="text-slate-600 mt-2">Funcionando</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConectaEducaBenefitsSection;
