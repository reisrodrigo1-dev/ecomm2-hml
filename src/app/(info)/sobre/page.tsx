import Image from "next/image";
import { AboutCard } from "@/components/about/about-card";
import { PhotosModal } from "@/components/special/photos-modal";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { about } from "@/constants/sobre";

export const dynamic = "force-static";

export default function SobrePage() {
	const paragraphs = about.whois.text
		.split("\n")
		.map((paragraph) => paragraph.trim())
		.filter(Boolean);

	return (
		<div className="bg-slate-50">
			<div className="wrapper col gap-8 py-8 sm:gap-10 sm:py-12">
				<section className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-[0_22px_55px_-42px_rgba(15,23,42,0.5)] sm:p-10">
					<p className="font-semibold text-accent-primary text-sm uppercase tracking-wide">
						Institucional
					</p>
					<h1 className="mt-2 font-bold text-3xl text-slate-900 leading-tight sm:text-4xl">
						Sobre a MeuCurso
					</h1>
				</section>

				<section className="col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_55px_-42px_rgba(15,23,42,0.5)] sm:p-8">
					<div className="col gap-2">
						<p className="font-semibold text-accent-primary text-sm uppercase tracking-wide">
							Nossa historia
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							{about.whois.title}
						</h2>
					</div>

					<div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(260px,420px)]">
						<div className="col gap-4">
							{paragraphs.map((paragraph, index) => (
								<p
									// biome-ignore lint/suspicious/noArrayIndexKey: Static data
									key={index}
									className="text-justify text-slate-700 text-sm leading-relaxed sm:text-base"
								>
									{paragraph}
								</p>
							))}
						</div>
						<figure className="overflow-hidden rounded-2xl border border-slate-200">
							<Image
								width={600}
								height={320}
								title="Socios"
								alt="Socios"
								src={"/socios.webp"}
								className="h-full w-full object-cover"
							/>
						</figure>
					</div>

					<section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{about.photos.building.map((item) => (
							<AspectRatio
								ratio={16 / 9}
								key={item.id}
								className="relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200"
							>
								<PhotosModal {...item}>
									<Image
										alt={item.alt}
										title={item.alt}
										fill
										src={item.path}
										className="object-cover"
									/>
								</PhotosModal>
							</AspectRatio>
						))}
					</section>
				</section>

				<section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_55px_-42px_rgba(15,23,42,0.5)] sm:p-8">
					<p className="font-semibold text-accent-primary text-sm uppercase tracking-wide">
						Direcionamento
					</p>
					<h2 className="mt-2 font-bold text-2xl text-slate-900 sm:text-3xl">
						{about.objective.title}
					</h2>
					<p className="mt-4 text-justify text-slate-700 text-sm leading-relaxed sm:text-base">
						{about.objective.text}
					</p>
				</section>

				<section className="col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_55px_-42px_rgba(15,23,42,0.5)] sm:p-8">
					<div className="col gap-2 text-center sm:text-left">
						<p className="font-semibold text-accent-primary text-sm uppercase tracking-wide">
							Cultura MeuCurso
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							Missao, visao e valores
						</h2>
					</div>
					<div className="grid gap-4 lg:grid-cols-3">
						{Object.values(about.slide).map((item) => (
							<AboutCard
								key={`${item.id}`}
								title={item.title}
								image={item.image}
								text={item.text}
							/>
						))}
					</div>
				</section>

				<section className="col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_55px_-42px_rgba(15,23,42,0.5)] sm:p-8">
					<p className="font-semibold text-accent-primary text-sm uppercase tracking-wide">
						Presenca
					</p>
					<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
						{about.local.title}
					</h2>
					<p className="text-justify text-slate-700 text-sm leading-relaxed sm:text-base">
						{about.local.text}
					</p>
					<div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
						<h3 className="font-bold text-slate-900">
							{about.local.address.street}
						</h3>
						<p className="text-slate-700 text-sm">
							{about.local.address.description}
						</p>
					</div>

					<iframe
						src={about.local.address.mapUrl}
						height="450"
						className="w-full rounded-2xl border border-slate-200"
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						title="MeuCurso Map"
					/>
				</section>
			</div>
		</div>
	);
}
