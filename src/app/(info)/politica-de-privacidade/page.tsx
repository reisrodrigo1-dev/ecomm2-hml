import type { Metadata } from 'next';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Política de privacidade da plataforma MeuCurso.'
};

export default function PoliticaDePrivacidadePage() {
  return (
    <main className="wrapper py-12">
      <article className="mx-auto max-w-4xl rounded-xl border border-neutral-200 bg-white p-6 shadow-sm md:p-10">
        <h1 className="mb-6 text-3xl font-bold text-accent-primary">Política de Privacidade</h1>

        <div className="space-y-5 text-sm leading-7 text-neutral-700 md:text-base">
          <p>
            A MeuCurso trata dados pessoais para viabilizar a navegação, a contratação de serviços,
            o suporte ao aluno e a melhoria contínua da experiência na plataforma.
          </p>
          <p>
            Os dados coletados podem incluir informações de cadastro, contato, uso da plataforma e histórico
            acadêmico, sempre em conformidade com a legislação aplicável, incluindo a LGPD.
          </p>
          <p>
            Adotamos medidas técnicas e administrativas para proteger os dados pessoais contra acessos não
            autorizados, vazamentos, alterações ou destruição indevida.
          </p>
          <p>
            O titular pode solicitar informações sobre o tratamento de seus dados, bem como exercer direitos
            previstos em lei pelos canais oficiais de atendimento da MeuCurso.
          </p>
          <p>
            Esta política poderá ser atualizada periodicamente para refletir mudanças de processos, produtos
            ou exigências legais.
          </p>
        </div>
      </article>
    </main>
  );
}
