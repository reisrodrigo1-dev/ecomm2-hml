'use client';

import React from 'react';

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
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Faça seu Cadastro
          </h2>
          <p className="text-slate-600 text-lg">
            Complete o formulário correspondente ao seu perfil
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Primeira Coluna - Professores/Conteudistas */}
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center lg:text-left">
              Professores/Conteudistas
            </h3>
            {formUrl ? (
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg flex-1">
                <iframe
                  src={formUrl}
                  width="100%"
                  height="900"
                  frameBorder="0"
                  style={{ display: 'block', minHeight: '900px' }}
                  className="rounded-2xl"
                />
              </div>
            ) : (
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center">
                <p className="text-slate-500">Formulário não configurado</p>
              </div>
            )}
          </div>

          {/* Segunda Coluna - Criadores de Conteúdo */}
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center lg:text-left">
              Criadores de Conteúdo
            </h3>
            {formUrl2 ? (
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg flex-1">
                <iframe
                  src={formUrl2}
                  width="100%"
                  height="900"
                  frameBorder="0"
                  style={{ display: 'block', minHeight: '900px' }}
                  className="rounded-2xl"
                />
              </div>
            ) : (
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center">
                <p className="text-slate-500">Formulário não configurado</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
