import React from 'react';
import { X, Check } from 'lucide-react';

const ComparisonSection: React.FC = () => {
  const others = [
    'Cronograma genérico igual para todos',
    'Aulas desatualizadas',
    'Sem diagnóstico de evolução'
  ];

  const meucurso = [
    'Inteligência Artificial (BIPE)',
    'Rota de Estudo Individual',
    'Corpo Docente de Referência',
    'Simulados com Diagnóstico'
  ];

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Outros Métodos</h3>
          <ul className="space-y-4">
            {others.map((item, index) => (
              <li key={index} className="flex items-center">
                <X className="w-6 h-6 text-red-500 mr-3" />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 text-white shadow-2xl transform scale-105">
          <h3 className="text-2xl font-bold mb-6 text-center">Método MeuCurso</h3>
          <ul className="space-y-4">
            {meucurso.map((item, index) => (
              <li key={index} className="flex items-center">
                <Check className="w-6 h-6 text-white mr-3" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;