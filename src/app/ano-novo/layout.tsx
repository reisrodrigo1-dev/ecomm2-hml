import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Promoção de Ano Novo 2026 - Ofertas Especiais em Cursos Jurídicos",
	description:
		"Comece 2026 com o pé direito! Aproveite ofertas especiais em cursos preparatórios para OAB, Pós-Graduação e Concursos Públicos. Promoção válida de 29/12 a 31/12!",
};

export default function AnoNovoLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
