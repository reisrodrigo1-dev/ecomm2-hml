'use client';

import React from 'react';

interface RegistrationFormProps {
  formUrl?: string;
  title?: string;
  description?: string;
  buttonText?: string;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({
  formUrl,
  title = 'Faça seu Cadastro',
  description = 'Preencha o formulário e nossa equipe entrará em contato com você',
  buttonText = 'Fale Conosco no WhatsApp'
}) => {
  return (
    <section className="bg-white py-16 px-4 w-full">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {title}
          </h2>
          <p className="text-slate-600 text-lg">
            {description}
          </p>
        </div>

        {formUrl ? (
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
            <iframe
              src={formUrl}
              width="100%"
              height="600"
              frameBorder="0"
              style={{ display: 'block', minHeight: '600px' }}
              className="rounded-2xl"
            />
          </div>
        ) : (
          <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center">
            <p className="text-slate-500 mb-4">
              Formulário não configurado
            </p>
            <p className="text-slate-400 text-sm">
              O formulário será integrado em breve. Por favor, contate-nos via WhatsApp para mais informações.
            </p>
            <a
              href="https://wa.me/5511999999999?text=Olá%20MeuCurso!%20Gostaria%20de%20saber%20mais%20sobre%20oportunidades%20de%20criadores%20de%20conteúdo"
              className="mt-6 inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300"
            >
              {buttonText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default RegistrationForm;
