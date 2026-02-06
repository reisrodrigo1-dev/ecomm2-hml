import {
	EnvelopeIcon,
	PhoneIcon,
	VoicemailIcon,
	WhatsappLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import {
	HelpAccordion,
	HelpAccordionItem,
} from "@/components/help/help-accordion";
import { HelpCard } from "@/components/help/help-card";
import { Separator } from "@/components/ui/separator";
import {
	address,
	attendants,
	faqArray,
	institutional,
} from "@/constants/help-data";

export const dynamic = "force-static";

export const metadata: Metadata = {
	title: "Central de Ajuda",
	description: "Central de ajuda MeuCurso, encontre tudo o que precisa aqui!",
};

export default async function CentralDeAjudaPage() {
	return (
		<div className="col wrapper">
			<div className="col items-center justify-center gap-10 px-4 transition-all duration-300">
				<div className="col gap-3 text-center md:w-max">
					<h1 className="font-bold text-3xl text-accent-primary">
						Central de Ajuda
						<Separator />
					</h1>
					<div>
						<h2>Seja bem-vindo a nossa central de ajuda!</h2>
						<h3>
							Aqui você encontra nossos canais de comunicação, como telefone,
							e-mail e endereço.
						</h3>
						<h4>
							Além de acessar as principais perguntas e respostas sobre os
							nossos serviços!
						</h4>
					</div>
				</div>
				<div className="col gap-10 md:flex-row">
					<HelpCard title="Atendimento Online">
						<div className="col gap-3 [&_a]:flex [&_a]:items-center [&_a]:gap-2">
							<Link
								target="_blank"
								href={attendants.online.whatsapp.contact}
							>
								<WhatsappLogoIcon
									weight="light"
									color="green"
									size={24}
								/>
								{attendants.online.whatsapp.text}
							</Link>
							<Link
								target="_blank"
								href={attendants.online.email.contact}
								className="underline"
							>
								<EnvelopeIcon
									weight="light"
									className="fill-accent-primary"
									size={24}
								/>{" "}
								{attendants.online.email.text}
							</Link>
							<Link
								target="_blank"
								href={attendants.online.tel.contact}
								className="underline"
							>
								<PhoneIcon
									weight="light"
									size={24}
								/>
								{attendants.online.tel.text}
							</Link>
						</div>
					</HelpCard>
					<HelpCard title="Atendimento Presencial">
						<div className="text-center">
							<p>Unidade São Paulo</p>
							<Link
								className="underline"
								href={address.mapLink}
								target="_blank"
							>
								Rua Luis Coelho, 340 | Consolação | São Paulo
							</Link>
						</div>
						<div className="col w-full px-10 text-sm">
							<p className="mb-5 max-w-60">
								A loja do MeuCurso está a poucos metros das Estações do Metro
								Consolação (linha verde) e Paulista (linha amarela).
							</p>
							<p>Horário de atendimento da Loja</p>
							<p>{attendants.presencial.dia_util}</p>
							<p>{attendants.presencial.other}</p>
						</div>
					</HelpCard>
					<HelpCard
						title="Canais Institucionais"
						className="max-w-90"
					>
						<p className="text-sm">
							Canais destinados a assuntos com a Diretoria e Coordernações,
							Assesoria de Imprensa e Parcerias Institucionais
						</p>
						<div className="col gap-3 [&_a]:flex [&_a]:w-max [&_a]:items-center [&_a]:gap-2">
							<Link
								target="_blank"
								href={institutional.parcerias.contact}
							>
								<WhatsappLogoIcon
									weight="light"
									color="green"
									size={24}
								/>
								{institutional.parcerias.text}
							</Link>

							<Link
								target="_blank"
								href={institutional.pedagogic.contact}
							>
								<WhatsappLogoIcon
									weight="light"
									color="green"
									size={24}
								/>
								{institutional.pedagogic.text}
							</Link>
							<Link
								target="_blank"
								className="underline"
								href={institutional.ouvidoria.contact}
							>
								<VoicemailIcon
									weight="light"
									className="fill-accent-primary"
									size={24}
								/>
								{institutional.ouvidoria.text}
							</Link>
						</div>
					</HelpCard>
				</div>
			</div>
			<Separator />
			<div className="col items-center justify-center gap-10 px-4 py-20 text-center">
				<h2 className="font-bold text-3xl text-accent-primary">
					FAQ
					<Separator />
				</h2>
				<div>
					<div className="w-75 rounded-lg bg-neutral-500/5 px-4 shadow-lg md:w-212.5 dark:bg-neutral-700/20">
						<HelpAccordion>
							{faqArray.map((item) => (
								<HelpAccordionItem
									key={item.id}
									id={item.id}
									title={item.title}
								>
									{item.content}
								</HelpAccordionItem>
							))}
						</HelpAccordion>
					</div>
				</div>
			</div>
		</div>
	);
}
