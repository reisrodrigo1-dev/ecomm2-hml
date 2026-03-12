'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface RegistrationFormProps {
  formUrl?: string;
  formUrl2?: string;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({
  formUrl,
  formUrl2
}) => {
  return (
    <section className="bg-white py-16 px-4 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Faça seu Cadastro
          </h2>
          <p className="text-slate-600 text-lg">
            Complete o formulário correspondente ao seu perfil
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Primeira Coluna - Professores/Conteudistas */}
          <div className="flex flex-col items-center text-center lg:text-left lg:items-start">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Professores/Conteudistas
            </h3>
            <p className="text-slate-600 mb-8 max-w-sm">
              Compartilhe seu conhecimento através de aulas, tutoria ou produção de conteúdo de qualidade
            </p>
            {formUrl ? (
              <a
                href={formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Preencher Formulário
                <ArrowRight className="w-5 h-5" />
              </a>
            ) : (
              <div className="bg-slate-50 text-slate-500 py-4 px-8 rounded-full">
                Formulário não configurado
              </div>
            )}
          </div>

          {/* Segunda Coluna - Criadores de Conteúdo */}
          <div className="flex flex-col items-center text-center lg:text-left lg:items-start">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Produtores de Conteúdo
            </h3>
            <p className="text-slate-600 mb-8 max-w-sm">
              Traga seus cursos e produtos digitais para nossa plataforma de vendas
            </p>
            {formUrl2 ? (
              <a
                href={formUrl2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Preencher Formulário
                <ArrowRight className="w-5 h-5" />
              </a>
            ) : (
              <div className="bg-slate-50 text-slate-500 py-4 px-8 rounded-full">
                Formulário não configurado
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
