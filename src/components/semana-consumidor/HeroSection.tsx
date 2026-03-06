'use client';

import React, { useEffect, useState } from 'react';
import { ShoppingBag, Zap, TrendingUp } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(139, 92, 246, 0.8);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .slide-in-down {
          animation: slideInDown 0.8s ease-out forwards;
        }

        .slide-in-up {
          animation: slideInUp 0.8s ease-out 0.2s forwards;
        }

        .pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .float-icon {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Floating icons */}
        <div className={`absolute top-10 left-10 float-icon ${isLoaded ? 'float-icon' : ''}`}>
          <div className="bg-gradient-to-br from-purple-400 to-blue-500 p-4 rounded-full shadow-lg">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className={`absolute top-20 right-10 float-icon ${isLoaded ? 'float-icon' : ''}`}>
          <div className="bg-gradient-to-br from-pink-400 to-red-500 p-4 rounded-full shadow-lg" style={{ animationDelay: '0.5s' }}>
            <Zap className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className={`absolute bottom-20 left-20 float-icon ${isLoaded ? 'float-icon' : ''}`}>
          <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-4 rounded-full shadow-lg" style={{ animationDelay: '1s' }}>
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Main content */}
        <div className={`mb-8 ${isLoaded ? 'slide-in-down' : 'opacity-0'}`}>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              SEMANA DO CONSUMIDOR
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
              MEUCURSO
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-2 font-light">
                Aproveite descontos incríveis em nossos cursos
          </p>
          <p className="text-lg md:text-xl text-purple-300 font-semibold">
            De 09 a 15 de março de 2026
          </p>
        </div>

        {/* Highlight boxes */}
        <div className={`grid md:grid-cols-3 gap-4 mb-12 ${isLoaded ? 'slide-in-up' : 'opacity-0'}`}>
          <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-400/50 rounded-xl p-6 backdrop-blur-sm hover:border-purple-300/80 transition-all duration-300">
            <div className="text-3xl font-bold text-purple-300 mb-2">
              7 DIAS
            </div>
            <p className="text-gray-300">De super descontos</p>
          </div>

          <div className={`bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-400/50 rounded-xl p-6 backdrop-blur-sm hover:border-pink-300/80 transition-all duration-300 ${isLoaded ? 'pulse-glow' : ''}`}>
            <div className="text-3xl font-bold text-pink-300 mb-2">
              ⚡ PROMOÇÃO
            </div>
            <p className="text-gray-300">Até 60% de desconto</p>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-xl p-6 backdrop-blur-sm hover:border-cyan-300/80 transition-all duration-300">
            <div className="text-3xl font-bold text-cyan-300 mb-2">
              100%
            </div>
            <p className="text-gray-300">Acesso imediato aos cursos</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isLoaded ? 'slide-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          <a href="#categorias-promocao" className="relative group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-lg overflow-hidden transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 inline-flex items-center justify-center">
            <span className="relative z-10 flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Aproveite a Promoção
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>

          <a href="#categorias-promocao" className="px-8 py-4 border-2 border-purple-300 text-purple-300 font-bold rounded-lg hover:bg-purple-500/10 hover:border-purple-200 transition-all duration-300 hover:scale-105 inline-block text-center">
            Ver Todas as Ofertas
          </a>
        </div>
      </div>

      {/* Bottom wave effect */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent opacity-5"></div>
    </section>
  );
};

export default HeroSection;
