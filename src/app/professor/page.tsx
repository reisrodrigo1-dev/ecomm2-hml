import type { Metadata } from "next";
import { Suspense } from "react";
import { TeacherMosaic } from "@/components/teacher/teacher-mosaic";

export const metadata: Metadata = { title: "/Professor" };

export default async function ProfessorPage() {
	return (
		<div className="col wrapper">
			<section className="col items-center gap-10 py-20">
				<h1 className="font-bold text-5xl italic">
					<span className="text-red-900">/</span>
					Professor
				</h1>
				<h2 className="max-w-xl text-justify">
					Descubra uma maneira inovadora de acessar conteúdos exclusivos e
					cursos oferecidos pelos seus professores preferidos com apenas um
					clique! Explore <i>/Professor</i> para ter acesso a um universo de
					conhecimento único, proporcionando uma nova e aprimorada experiência
					ao acompanhar as valiosas orientações de seus mestres favoritos.
				</h2>
			</section>
			<section>
				<Suspense
					fallback={
						<p className="w-full text-center">Carregando professores...</p>
					}
				>
					<TeacherMosaic />
				</Suspense>
			</section>
		</div>
	);
}
