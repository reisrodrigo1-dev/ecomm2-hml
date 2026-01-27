import React from 'react';
import { Check, Shield, Lock, Award } from 'lucide-react';
import CountdownTimer from './CountdownTimer';

const OfferSection: React.FC = () => {
  const benefits = [
    'Acesso até a data da prova',
    'Cronograma Recalculável',
    'Mentorias de Performance',
    'Acesso ilimitado às aulas'
  ];

  return (
    <section className="bg-slate-900 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="text-center mb-8">
            <span className="inline-block bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              MATRÍCULAS ABERTAS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Extensivo OAB 1ª Fase - Cronograma 130 Dias
            </h2>
            <div className="mb-6">
              <span className="text-2xl text-slate-500 line-through mr-4">R$ 1.649</span>
              <span className="text-4xl font-bold text-red-600">R$ 1.154,00</span>
            </div>
            <p className="text-lg text-slate-600 mb-8">ou 12x de R$ 96,17</p>
            <CountdownTimer endDate={new Date('2026-02-01T00:00:00Z')} />
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-colors mb-8">
              Garantir Vaga Agora
            </button>
          </div>
          <ul className="space-y-4 mb-8">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center">
                <Check className="w-6 h-6 text-green-500 mr-3" />
                <span className="text-slate-700">{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full">
              <Shield className="w-5 h-5 text-green-500 mr-2" />
              <span className="text-sm text-slate-700">Garantia 30 dias</span>
            </div>
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full">
              <Lock className="w-5 h-5 text-blue-500 mr-2" />
              <span className="text-sm text-slate-700">Pagamento Seguro</span>
            </div>
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full">
              <Award className="w-5 h-5 text-yellow-500 mr-2" />
              <span className="text-sm text-slate-700">Certificado SSL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;