'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface PromoItem {
  id: string;
  category: string;
  product: string;
  originalPrice: string;
  regularPrice: string;
  promoPrice: string;
  discount: string;
  highlight?: boolean;
}

const promos: PromoItem[] = [
  {
    id: '1',
    category: 'OAB SP',
    product: 'Cronograma 60 dias TOP 10 disciplinas',
    originalPrice: 'R$ 798,00',
    regularPrice: 'R$ 599,00',
    promoPrice: 'R$ 499,00',
    discount: '37%',
    highlight: true,
  },
  {
    id: '2',
    category: 'OAB SP',
    product: 'Cronograma 60 dias TOP 20 disciplinas',
    originalPrice: 'R$ 1.499,00',
    regularPrice: 'R$ 798,00',
    promoPrice: 'R$ 674,00',
    discount: '55%',
    highlight: true,
  },
  {
    id: '3',
    category: 'Concursos',
    product: 'Escrevente TJSP Presencial',
    originalPrice: 'R$ 1.699,00',
    regularPrice: 'R$ 1.099,00',
    promoPrice: 'R$ 1.019,00',
    discount: '40%',
  },
  {
    id: '4',
    category: 'Concursos',
    product: 'Escrevente TJSP Online',
    originalPrice: 'R$ 999,00',
    regularPrice: 'R$ 699,00',
    promoPrice: 'R$ 599,00',
    discount: '40%',
  },
  {
    id: '5',
    category: 'Pós-Graduação',
    product: 'Atuação Prática na Advocacia',
    originalPrice: 'R$ 2.499,00',
    regularPrice: 'R$ 999,00',
    promoPrice: 'R$ 999,00',
    discount: 'Sem alteração',
  },
  {
    id: '6',
    category: 'Pós-Graduação',
    product: 'Demais Programas',
    originalPrice: 'R$ 4.998,00',
    regularPrice: 'R$ 2.499,00',
    promoPrice: 'R$ 1.999,00',
    discount: '60%',
    highlight: true,
  },
];

const HighlightPromos: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section className="w-full bg-gradient-to-b from-slate-900 to-slate-800 py-16 px-4">
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 1;
            max-height: 500px;
          }
          to {
            opacity: 0;
            max-height: 0;
          }
        }

        .expand-item {
          animation: slideDown 0.3s ease-out forwards;
        }

        .collapse-item {
          animation: slideUp 0.3s ease-out forwards;
        }

        @keyframes glow-border {
          0%, 100% {
            border-color: rgba(139, 92, 246, 0.3);
            background-color: rgba(139, 92, 246, 0.05);
          }
          50% {
            border-color: rgba(139, 92, 246, 0.7);
            background-color: rgba(139, 92, 246, 0.15);
          }
        }

        .promo-card-highlight {
          animation: glow-border 3s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Promoções em Destaque
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Veja os principais produtos em promoção</p>
        </div>

        {/* Promos list */}
        <div className="space-y-4">
          {promos.map((promo) => (
            <div
              key={promo.id}
              className={`rounded-lg border transition-all duration-300 overflow-hidden ${
                promo.highlight
                  ? 'promo-card-highlight border-purple-500/50'
                  : 'border-slate-700 hover:border-purple-500/50 bg-slate-800/50 hover:bg-slate-800/70'
              }`}
            >
              {/* Main content */}
              <button
                onClick={() => setExpanded(expanded === promo.id ? null : promo.id)}
                className="w-full p-4 md:p-6 text-left hover:bg-slate-700/30 transition-colors duration-200"
              >
                <div className="flex items-center justify-between gap-4">
                  {/* Left side */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs md:text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-purple-500/50 text-purple-200">
                        {promo.category}
                      </span>
                      {promo.highlight && (
                        <span className="text-xs md:text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-red-500/30 to-orange-500/30 border border-red-500/50 text-red-300">
                          🔥 Destaque
                        </span>
                      )}
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-white mb-2">
                      {promo.product}
                    </h3>
                  </div>

                  {/* Right side - prices */}
                  <div className="text-right">
                    <div className="text-sm text-gray-500 line-through mb-1">
                      {promo.originalPrice}
                    </div>
                    <div className="text-xl md:text-2xl font-bold text-green-400 mb-1">
                      {promo.promoPrice}
                    </div>
                    <div className="text-xs md:text-sm font-bold text-pink-400">
                      {promo.discount}
                    </div>
                  </div>

                  {/* Expand button */}
                  <button
                    className="ml-2 transition-transform duration-300"
                    style={{
                      transform: expanded === promo.id ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ChevronDown className="w-5 h-5 text-purple-400" />
                  </button>
                </div>
              </button>

              {/* Expandable content */}
              {expanded === promo.id && (
                <div className="expand-item border-t border-slate-700 bg-slate-900/50 p-4 md:p-6">
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-1">Preço Original</p>
                      <p className="text-lg font-semibold text-gray-400 line-through">
                        {promo.originalPrice}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-1">Preço Regular</p>
                      <p className="text-lg font-semibold text-blue-400">
                        {promo.regularPrice}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-1">Promoção</p>
                      <p className="text-lg font-semibold text-green-400">
                        {promo.promoPrice}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded p-4 mb-4 border border-purple-500/30">
                    <p className="text-sm text-purple-200">
                      💡 <span className="font-semibold">Economia:</span> Você economiza{' '}
                      <span className="font-bold text-green-400">
                        R$ {(parseFloat(promo.originalPrice.replace('R$ ', '').replace(',', '.')) - parseFloat(promo.promoPrice.replace('R$ ', '').replace(',', '.'))).toFixed(2)}
                      </span>{' '}
                      nesta promoção!
                    </p>
                  </div>

                  <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200">
                    Comprar Agora
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Info banner */}
        <div className="mt-12 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-lg p-6 text-center">
          <p className="text-blue-200">
            ℹ️ <span className="font-semibold">Importante:</span> No dia 16 de março, os preços retornam aos valores regulares. No dia 17, nova campanha "Aprovados" entra em vigor.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HighlightPromos;
