import type { Metadata } from 'next';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Termos de uso da plataforma MeuCurso.'
};

export default function TermosDeUsoPage() {
  return (
    <main className="wrapper py-12">
      <article className="mx-auto max-w-4xl rounded-xl border border-neutral-200 bg-white p-6 shadow-sm md:p-10">
        <h1 className="mb-6 text-3xl font-bold text-accent-primary">Termos de Uso</h1>

        <div className="space-y-5 text-sm leading-7 text-neutral-700 md:text-base">
          <p>
            Ao acessar e utilizar os serviços da MeuCurso, o usuário concorda com estes termos de uso,
            com a legislação aplicável e com as políticas internas da plataforma.
          </p>
          <p>
            O uso da conta é pessoal e intransferível. O usuário é responsável por manter suas credenciais
            de acesso em segurança e por todas as ações realizadas em seu cadastro.
          </p>
          <p>
            Os conteúdos educacionais disponibilizados são protegidos por direitos autorais e destinados ao
            estudo individual, sendo proibida a reprodução, distribuição ou compartilhamento sem autorização.
          </p>
          <p>
            A MeuCurso poderá atualizar estes termos a qualquer momento para refletir mudanças operacionais,
            legais ou de produto. Em caso de alterações relevantes, os usuários serão comunicados por meios
            oficiais.
          </p>
          <p>
            Em caso de dúvidas sobre estes termos, entre em contato pelos canais oficiais de atendimento.
          </p>
        </div>
      </article>
    </main>
  );
}
