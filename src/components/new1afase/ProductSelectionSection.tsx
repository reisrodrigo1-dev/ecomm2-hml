'use client';

import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';

interface Product {
  id: string;
  title: string;
  startDate: string;
  schedule: string;
  phase1: string;
  phase2: string;
  originalPrice: number;
  discount: number;
  discountedPrice: number;
  installments: number;
  installmentValue: number;
  description?: string;
}

const ProductSelectionSection: React.FC = () => {
  const [selectedExam, setSelectedExam] = useState('47');
  const [selectedModality, setSelectedModality] = useState('online');

  const exams = [
    { id: '47', label: 'Exame 47' },
    { id: '48', label: 'Exame 48' },
    { id: '49', label: 'Exame 49' }
  ];

  const modalities = [
    { id: 'online', label: 'Online' },
    { id: 'presencial', label: 'Presencial' }
  ];

  const courseFeatures = [
    { label: 'AULAS + MATERIAIS', value: '330+' },
    { label: 'QUESTÕES PARA TREINO', value: '2.000' },
    { label: 'SIMULADOS NO FORMATO OAB/FGV', value: '3' },
    { label: 'DISCIPLINAS', value: '20' },
    { label: 'E-BOOKS ESPECIAIS', value: '60' },
    { label: 'AULAS ESPECIAIS DE REVISÃO', value: '60' }
  ];

  const products: Record<string, Record<string, Product[]>> = {
    '47': {
      online: [
        {
          id: 'oab47-online-1',
          title: 'Cronograma 90 dias',
          startDate: 'Início 26/01',
          schedule: 'Segunda a quinta, das 19h00 às 21h20',
          phase1: '26/01 a 20/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '23/02 a 03/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1229,
          discount: 35,
          discountedPrice: 798.85,
          installments: 12,
          installmentValue: 66.57,
          description: 'Perfeito para quem trabalha durante o dia'
        },
        {
          id: 'oab47-online-2',
          title: 'Cronograma 120 dias',
          startDate: 'Início 01/02',
          schedule: 'Sábados e domingos, das 09h00 às 13h00',
          phase1: '01/02 a 22/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '01/03 a 10/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1199,
          discount: 38,
          discountedPrice: 742.38,
          installments: 12,
          installmentValue: 61.87,
          description: 'Ideal para aproveitar o fim de semana'
        },
        {
          id: 'oab47-online-3',
          title: 'Cronograma 180 dias',
          startDate: 'Início 10/02',
          schedule: 'Segunda a sexta, das 17h00 às 19h30',
          phase1: '10/02 a 28/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '03/03 a 15/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1349,
          discount: 32,
          discountedPrice: 916.32,
          installments: 12,
          installmentValue: 76.36,
          description: 'Para quem quer intensificar os estudos'
        }
      ],
      presencial: [
        {
          id: 'oab47-presencial-1',
          title: 'Cronograma 90 dias',
          startDate: 'Início 26/01',
          schedule: 'Segunda a quinta, das 19h00 às 21h20',
          phase1: '26/01 a 20/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '23/02 a 03/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1799,
          discount: 30,
          discountedPrice: 1259.30,
          installments: 12,
          installmentValue: 104.94,
          description: 'Experiência presencial para melhor interação'
        },
        {
          id: 'oab47-presencial-2',
          title: 'Cronograma 120 dias',
          startDate: 'Início 01/02',
          schedule: 'Sábados e domingos, das 09h00 às 13h00',
          phase1: '01/02 a 22/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '01/03 a 10/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1769,
          discount: 32,
          discountedPrice: 1202.88,
          installments: 12,
          installmentValue: 100.24,
          description: 'Aulas ao vivo no final de semana'
        },
        {
          id: 'oab47-presencial-3',
          title: 'Cronograma 180 dias',
          startDate: 'Início 10/02',
          schedule: 'Segunda a sexta, das 17h00 às 19h30',
          phase1: '10/02 a 28/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '03/03 a 15/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1999,
          discount: 28,
          discountedPrice: 1439.28,
          installments: 12,
          installmentValue: 119.94,
          description: 'Programa acelerado com aulas presenciais'
        }
      ]
    },
    '48': {
      online: [
        {
          id: 'oab48-online-1',
          title: 'Cronograma 90 dias',
          startDate: 'Início 02/02',
          schedule: 'Segunda a quinta, das 19h00 às 21h20',
          phase1: '02/02 a 27/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '02/03 a 10/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1229,
          discount: 35,
          discountedPrice: 798.85,
          installments: 12,
          installmentValue: 66.57,
          description: 'Perfeito para quem trabalha durante o dia'
        },
        {
          id: 'oab48-online-2',
          title: 'Cronograma 120 dias',
          startDate: 'Início 08/02',
          schedule: 'Sábados e domingos, das 09h00 às 13h00',
          phase1: '08/02 a 01/03 - Módulo EXCLUSIVAMENTE online',
          phase2: '08/03 a 17/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1199,
          discount: 38,
          discountedPrice: 742.38,
          installments: 12,
          installmentValue: 61.87,
          description: 'Ideal para aproveitar o fim de semana'
        }
      ],
      presencial: [
        {
          id: 'oab48-presencial-1',
          title: 'Cronograma 90 dias',
          startDate: 'Início 02/02',
          schedule: 'Segunda a quinta, das 19h00 às 21h20',
          phase1: '02/02 a 27/02 - Módulo EXCLUSIVAMENTE online',
          phase2: '02/03 a 10/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1799,
          discount: 30,
          discountedPrice: 1259.30,
          installments: 12,
          installmentValue: 104.94,
          description: 'Experiência presencial para melhor interação'
        },
        {
          id: 'oab48-presencial-2',
          title: 'Cronograma 120 dias',
          startDate: 'Início 08/02',
          schedule: 'Sábados e domingos, das 09h00 às 13h00',
          phase1: '08/02 a 01/03 - Módulo EXCLUSIVAMENTE online',
          phase2: '08/03 a 17/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1769,
          discount: 32,
          discountedPrice: 1202.88,
          installments: 12,
          installmentValue: 100.24,
          description: 'Aulas ao vivo no final de semana'
        }
      ]
    },
    '49': {
      online: [
        {
          id: 'oab49-online-1',
          title: 'Cronograma 90 dias',
          startDate: 'Início 09/02',
          schedule: 'Segunda a quinta, das 19h00 às 21h20',
          phase1: '09/02 a 06/03 - Módulo EXCLUSIVAMENTE online',
          phase2: '09/03 a 17/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1229,
          discount: 35,
          discountedPrice: 798.85,
          installments: 12,
          installmentValue: 66.57,
          description: 'Perfeito para quem trabalha durante o dia'
        }
      ],
      presencial: [
        {
          id: 'oab49-presencial-1',
          title: 'Cronograma 90 dias',
          startDate: 'Início 09/02',
          schedule: 'Segunda a quinta, das 19h00 às 21h20',
          phase1: '09/02 a 06/03 - Módulo EXCLUSIVAMENTE online',
          phase2: '09/03 a 17/05 - Módulo Regular (ao vivo/Presencial)',
          originalPrice: 1799,
          discount: 30,
          discountedPrice: 1259.30,
          installments: 12,
          installmentValue: 104.94,
          description: 'Experiência presencial para melhor interação'
        }
      ]
    }
  };

  const currentProducts = products[selectedExam][selectedModality];

  const benefits = [
    '+330 aulas, 2.000 questões, materiais exclusivos',
    '60 aulas especiais de revisão e aprofundamento',
    '3 simulados no formato OAB/FGV para avaliar seu desempenho',
    'Planejamento de estudos estruturado',
    'Acompanhamento exclusivo pelo WhatsApp',
    'Central de dúvidas no BIPE',
    'Táticas de controle emocional para alto desempenho'
  ];

  return (
    <section className="bg-slate-50 py-16 px-4">
      <style>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse-button {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        .animate-products {
          animation: fadeInScale 0.5s ease-out;
        }
        
        .animate-authority {
          animation: fadeInScale 0.6s ease-out 0.1s both;
        }
        
        .button-selected {
          animation: pulse-button 0.4s ease-out;
        }
        
        .modality-button {
          transition: all 0.3s ease-out;
        }
        
        .modality-button:active {
          animation: pulse-button 0.3s ease-out;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto">
        {/* Exam Selector */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Selecione a 1ª Fase da OAB que você vai fazer
          </h2>
          <div className="flex gap-3 flex-wrap justify-center">
            {exams.map((exam) => (
              <button
                key={exam.id}
                onClick={() => setSelectedExam(exam.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedExam === exam.id
                    ? 'bg-red-600 text-white shadow-lg button-selected'
                    : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-red-600 hover:shadow-md'
                }`}
              >
                {exam.label}
              </button>
            ))}
          </div>
        </div>

        {/* Course Features */}
        <div className="bg-white rounded-2xl p-8 mb-8 border border-slate-200 animate-authority">
          <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Quando o assunto é OAB, nós dominamos</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-red-600 mb-2">+85.000</div>
              <div className="text-sm text-slate-600">APROVADOS NA OAB</div>
            </div>
            <div className="text-center hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-red-600 mb-2">+7 anos</div>
              <div className="text-sm text-slate-600">TRABALHANDO COM O EXAME DA ORDEM</div>
            </div>
            <div className="text-center hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-red-600 mb-2">+120 mil</div>
              <div className="text-sm text-slate-600">LIVROS VENDIDOS PELA EDITORA JUSPODIVM</div>
            </div>
          </div>
        </div>

        {/* Modality Selector */}
        <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center">Escolha a melhor opção pra você</h3>
        <div className="flex gap-3 mb-8 justify-center">
          {modalities.map((modality) => (
            <button
              key={modality.id}
              onClick={() => setSelectedModality(modality.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 modality-button ${
                selectedModality === modality.id
                  ? 'bg-red-600 text-white shadow-lg button-selected'
                  : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-red-600 hover:shadow-md'
              }`}
            >
              {modality.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {currentProducts.map((product, index) => {
            const productFeatures = [
              { label: 'AULAS + MATERIAIS', value: index === 0 ? '330+' : index === 1 ? '280+' : '220+' },
              { label: 'QUESTÕES PARA TREINO', value: index === 0 ? '2.000' : index === 1 ? '1.800' : '1.500' },
              { label: 'SIMULADOS NO FORMATO OAB/FGV', value: '3' },
              { label: 'DISCIPLINAS', value: '20' },
              { label: 'E-BOOKS ESPECIAIS', value: '60' },
              { label: 'AULAS ESPECIAIS DE REVISÃO', value: '60' }
            ];

            return (
            <div 
              key={product.id} 
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 animate-products"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Header */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-slate-900 text-sm flex-1">{product.title}</h3>
                  <div className="text-right flex-shrink-0 ml-2">
                    <div className="inline-block bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold animate-pulse">
                      -{product.discount}%
                    </div>
                  </div>
                </div>
                {product.description && (
                  <p className="text-xs text-slate-600 italic">{product.description}</p>
                )}
              </div>

              {/* Course Features */}
              <div className="mb-4 pb-4 border-b border-slate-200">
                <p className="text-xs font-semibold text-slate-900 mb-3">O que você encontra:</p>
                <div className="grid grid-cols-2 gap-2">
                  {productFeatures.map((feature, idx) => (
                    <div key={idx} className="text-center hover:scale-110 transition-transform duration-200">
                      <div className="text-lg font-bold text-red-600">{feature.value}</div>
                      <div className="text-xs text-slate-600">{feature.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Schedule Info */}
              <div className="mb-4 pb-4 border-b border-slate-200">
                <p className="text-sm font-semibold text-red-600 mb-1">{product.startDate}</p>
                <p className="text-xs text-slate-600 mb-2">{product.schedule}</p>
                <p className="text-xs text-slate-500 mb-1">{product.phase1}</p>
                <p className="text-xs text-slate-500">{product.phase2}</p>
              </div>

              {/* Price */}
              <div className="mb-4">
                <span className="text-xs text-slate-500 line-through block mb-1">
                  R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                <div className="text-2xl font-bold text-red-600 mb-1">
                  R$ {product.discountedPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-slate-600">
                  ou {product.installments}x de R$ {product.installmentValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95 text-sm">
                Garantir Matrícula
              </button>
            </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-white rounded-2xl p-8 border border-slate-200 animate-products" style={{ animationDelay: '0.3s' }}>
          <p className="text-slate-700 text-lg mb-4">
            Antecipe-se, organize seus estudos desde já e assegure o seu melhor desempenho na 1ª fase com confiança.
          </p>
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 hover:scale-125 transition-transform duration-200" style={{ transitionDelay: `${i * 0.1}s` }} />
            ))}
          </div>
          <p className="text-sm text-slate-600">
            Mais de 550 mil aprovados comprovam: a metodologia MeuCurso funciona.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductSelectionSection;