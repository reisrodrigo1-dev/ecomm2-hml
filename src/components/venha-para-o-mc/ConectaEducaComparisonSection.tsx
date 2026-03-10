import React from 'react';
import { Check, X } from 'lucide-react';

interface ComparisonFeature {
  feature: string;
  traditional: boolean;
  conectaeduca: boolean;
}

const ConectaEducaComparisonSection: React.FC = () => {
  const features: ComparisonFeature[] = [
    { feature: 'Gestão Centralizada de Aulas', traditional: false, conectaeduca: true },
    { feature: 'Controle de Pagamentos Automático', traditional: false, conectaeduca: true },
    { feature: 'Liberar Acesso Automático', traditional: false, conectaeduca: true },
    { feature: 'Certificados Automáticos', traditional: false, conectaeduca: true },
    { feature: 'Área do Aluno Completa', traditional: false, conectaeduca: true },
    { feature: 'Dashboard Financeiro', traditional: false, conectaeduca: true },
    { feature: 'Sistema de Afiliados', traditional: false, conectaeduca: true },
    { feature: 'Controle de Progresso', traditional: true, conectaeduca: true },
    { feature: 'Fator Humano Necessário', traditional: true, conectaeduca: false },
    { feature: 'Escalabilidade Limitada', traditional: true, conectaeduca: false },
  ];

  return (
    <section className="bg-slate-50 py-16 px-4 w-full">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
          <span className="text-red-600">Compare:</span> Forma Tradicional vs ConectaEduca
        </h2>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-200">
                <th className="text-left px-6 py-4 font-semibold text-slate-900">Funcionalidade</th>
                <th className="text-center px-6 py-4 font-semibold text-slate-900">
                  <div className="text-xs uppercase">Forma Tradicional</div>
                  <div className="text-sm">Excel, WhatsApp, YouTube</div>
                </th>
                <th className="text-center px-6 py-4 font-semibold text-white bg-red-600">
                  <div className="text-xs uppercase">ConectaEduca</div>
                  <div className="text-sm">Plataforma Integrada</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-100'}>
                  <td className="px-6 py-4 text-slate-700 font-medium">{item.feature}</td>
                  <td className="px-6 py-4 text-center">
                    {item.traditional ? (
                      <Check className="w-5 h-5 text-green-600 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item.conectaeduca ? (
                      <Check className="w-5 h-5 text-green-600 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-red-500 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {features.map((item, index) => (
            <div key={index} className="bg-white rounded-lg p-4 border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-3">{item.feature}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-xs text-slate-500 mb-2">Tradicional</p>
                  {item.traditional ? (
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  ) : (
                    <X className="w-5 h-5 text-red-500 mx-auto" />
                  )}
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 mb-2">ConectaEduca</p>
                  {item.conectaeduca ? (
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  ) : (
                    <X className="w-5 h-5 text-red-500 mx-auto" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConectaEducaComparisonSection;
