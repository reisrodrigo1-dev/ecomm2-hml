'use client';

import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isActive: boolean;
}

const CountdownTimer: React.FC = () => {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isActive: false,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const promoEnd = new Date('2026-03-16T23:59:59').getTime();
      const now = new Date().getTime();
      const difference = promoEnd - now; // Updated promo end date

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeRemaining({
          days,
          hours,
          minutes,
          seconds,
          isActive: true,
        });
      } else {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isActive: false,
        });
      }
    };

    calculateTimeRemaining();
    const timer = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBox = ({ label, value }: { label: string; value: number }) => (
    <div className="flex flex-col items-center gap-2">
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-4 md:p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 min-w-16 md:min-w-20">
        <div className="text-2xl md:text-4xl font-bold text-white font-mono">
          {String(value).padStart(2, '0')}
        </div>
      </div>
      <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase">
        {label}
      </span>
    </div>
  );

  if (!timeRemaining.isActive) {
    return (
      <div className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-6 px-4 text-center">
        <p className="text-xl md:text-2xl font-bold text-white">
          ⏰ A promoção Semana do Consumidor terminou! Aguarde a próxima campanha.
        </p>
      </div>
    );
  }

  return (
    <section className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <style>{`
        @keyframes pulse-border {
          0%, 100% {
            border-color: rgba(139, 92, 246, 0.5);
            box-shadow: 0 0 15px rgba(139, 92, 246, 0.3);
          }
          50% {
            border-color: rgba(139, 92, 246, 0.8);
            box-shadow: 0 0 25px rgba(139, 92, 246, 0.6);
          }
        }

        .countdown-container {
          animation: pulse-border 2s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="w-8 h-8 text-purple-400" />
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tempo Limitado!
            </h2>
          </div>
          <p className="text-gray-400 text-lg">Aproveite enquanto os descontos ainda estão válidos</p>
        </div>

        {/* Countdown boxes */}
        <div className="countdown-container border-2 border-purple-500/50 rounded-2xl p-8 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm">
          <div className="grid grid-cols-4 gap-3 md:gap-6 mb-8">
            <TimeBox label="Dias" value={timeRemaining.days} />
            <TimeBox label="Horas" value={timeRemaining.hours} />
            <TimeBox label="Min" value={timeRemaining.minutes} />
            <TimeBox label="Seg" value={timeRemaining.seconds} />
          </div>

          {/* Motivational text */}
          <div className="text-center">
            <p className="text-gray-300 text-sm md:text-base mb-4">
              Prorrogamos até <span className="font-bold text-pink-300">16/03/2026 23:59</span>. { /* mensagem da prorrogação */}
              {timeRemaining.days === 0 && (timeRemaining.hours < 24) ? (
                <span className="ml-2 font-bold text-yellow-300">Últimas horas!</span>
              ) : null}
            </p>
            <div className="inline-block bg-gradient-to-r from-purple-600/50 to-pink-600/50 border border-purple-400/50 rounded-lg px-6 py-3">
              <p className="text-purple-200 font-semibold">
                🔥 Promoção Válida de 09 a 16 de Março
              </p>
            </div>
          </div>
        </div>

        {/* Timeline visual */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-4 text-sm md:text-base text-gray-400">
            <span>Dia 09</span>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            <span>Dia 15</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
