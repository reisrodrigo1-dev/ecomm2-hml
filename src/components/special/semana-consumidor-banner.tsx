'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';

const SemanaConsumidorBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isCampaignActive, setIsCampaignActive] = useState(false);

  useEffect(() => {
    const checkCampaignActive = () => {
      const now = new Date();
      const campaignStart = new Date(2026, 2, 9, 0, 0, 0); // 09/03/2026 00:00
      const campaignEnd = new Date(2026, 2, 16, 23, 59, 59); // 16/03/2026 23:59:59

      const isActive = now >= campaignStart && now < campaignEnd;
      setIsCampaignActive(isActive);
    };

    checkCampaignActive();
    const interval = setInterval(checkCampaignActive, 60000); // Verifica a cada 1 minuto

    return () => clearInterval(interval);
  }, []);

  if (!isVisible || !isCampaignActive) return null;

  return (
    <div className="semana-consumidor-banner left-0 right-0 z-30 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 shadow-lg">
      <style>{`
        @keyframes pulse-banner {
          0%, 100% {
            opacity: 0.95;
          }
          50% {
            opacity: 1;
          }
        }

        .banner-container {
          animation: pulse-banner 3s ease-in-out infinite;
        }

        @media (max-width: 767px) {
          .semana-consumidor-banner {
            position: fixed;
            top: 60px;
            bottom: auto;
          }
        }

        @media (min-width: 768px) {
          .semana-consumidor-banner {
            position: fixed;
            bottom: 0;
          }
        }
      `}</style>

      <div className="banner-container max-w-full mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
        {/* Esquerda - Texto da campanha */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="text-lg md:text-xl font-bold text-white whitespace-nowrap">
            ⚡ SEMANA DO CONSUMIDOR
          </span>
          <span className="hidden sm:inline text-gray-100 font-medium text-sm md:text-base">
            Até 60% OFF - GARANTA SEU DESCONTO!
          </span>
        </div>

        {/* Centro - Contador e botão */}
        <div className="flex items-center gap-3 whitespace-nowrap w-full md:w-auto justify-center md:justify-end order-last md:order-none">
          <div className="hidden sm:block">
            <div className="text-xs md:text-sm text-gray-100">
              <span className="font-bold">09 a 16 de março</span>
            </div>
          </div>

          <Link
            href="/semana-consumidor"
            className="flex items-center gap-2 bg-white text-purple-600 hover:bg-gray-50 font-bold px-3 md:px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 text-xs md:text-sm whitespace-nowrap"
          >
            Ver Agora
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Direita - Botão fechar */}
        <button
          onClick={() => setIsVisible(false)}
          className="flex items-center justify-center w-8 h-8 hover:bg-white/20 rounded-lg transition-colors duration-200 text-white"
          title="Fechar banner"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SemanaConsumidorBanner;
