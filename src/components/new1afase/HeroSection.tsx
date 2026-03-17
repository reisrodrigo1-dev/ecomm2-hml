import React from "react";
import { Check, X } from "lucide-react";

const HeroSection: React.FC = () => {
	return (
		<section className="bg-white py-16 px-4 w-full overflow-hidden">
			<style>{`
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
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes shimmer {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        .animate-slide-in-down {
          animation: slideInDown 0.8s ease-out;
        }
        
        .animate-slide-in-up {
          animation: slideInUp 0.8s ease-out 0.2s both;
        }
        
        .animate-slide-in-up-delay {
          animation: slideInUp 0.8s ease-out 0.4s both;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
        
        .hover-scale {
          transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;
        }
        
        .hover-scale:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(239, 68, 68, 0.2);
        }
      `}</style>

			<div className="w-full text-center">
				<h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 animate-slide-in-down">
					Prepare-se para a OAB 1ª Fase com um método que{" "}
					<span className="text-red-600 animate-shimmer inline-block">
						realmente funciona
					</span>
				</h1>
				<p className="text-xl text-slate-600 mb-8 max-w-4xl mx-auto animate-slide-in-up">
					Na{" "}
					<span className="font-semibold text-slate-900">
						plataforma única do MeuCurso
					</span>
					, você estuda com{" "}
					<span className="font-semibold text-slate-900">
						conteúdo, treino e revisão
					</span>{" "}
					focados no que mais cai na prova. Turmas online e presenciais em São
					Paulo, com professores renomados e{" "}
					<span className="text-red-600">alto índice de aprovação</span>.
				</p>
				<button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-full text-lg mb-12 transition-all duration-300 hover-scale animate-slide-in-up-delay hover:shadow-lg">
					Garantir Vaga Agora
				</button>
				{/* Dashboard Mockup - comentado
        <div className="bg-gray-200 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto animate-float">
          <p className="text-slate-500">Plataforma MeuCurso - Dashboard Mockup</p>
          <div className="bg-gray-300 h-64 rounded-lg mt-4 hover-scale"></div>
        </div>
        */}
			</div>
		</section>
	);
};

export default HeroSection;
