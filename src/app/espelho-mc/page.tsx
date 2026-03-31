import type { Metadata } from "next";
import { EspelhoMC } from "@/components/espelho-mc/EspelhoMC";

export const metadata: Metadata = {
	title: "Espelho OAB - Calculadora 2ª Fase",
	description:
		"Calculadora para avaliação da prova prático-profissional da 2ª fase do Exame da OAB",
};

export default function EspelhoMCPage() {
	return <EspelhoMC />;
}
