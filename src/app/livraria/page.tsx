import Link from "next/link";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { Button } from "@/components/ui/button";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds } from "@/constants/categories-data";
import { address } from "@/constants/help-data";

export default function LivrariaPage() {
	return (
		<div className="bg-slate-50">
			<BannerCarouselRender id={BannerId.LIBRARY} />
			<div className="col wrapper gap-8 py-8 sm:gap-10 sm:py-12">
				<section className="rounded-3xl border border-amber-100 bg-gradient-to-r from-amber-50 via-orange-50 to-red-50 p-6 shadow-[0_20px_50px_-40px_rgba(15,23,42,0.45)] sm:p-8">
					<div className="col gap-5">
						<div className="col gap-2 text-slate-900">
							<p className="font-semibold text-amber-700 text-sm uppercase tracking-wide">
								Livraria MeuCurso
							</p>
							<h1 className="font-bold text-2xl leading-tight sm:text-3xl">
								Livros e kits para apoiar seus estudos
							</h1>
							<p className="max-w-4xl text-slate-700 text-sm leading-relaxed sm:text-base">
								Os livros adquiridos em nosso site estao disponiveis para retirada
								em nossa unidade fisica.
							</p>
						</div>

						<div className="flex flex-wrap gap-3">
							<Link
								href="https://meucurso.editorajuspodivm.com.br/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<Button
									className="h-11 px-6 font-bold text-sm sm:h-12 sm:text-base"
									variant="mc"
								>
									Receber em casa
								</Button>
							</Link>
							<Link
								href={address.mapLink}
								className="inline-flex h-11 items-center rounded-lg border border-amber-200 bg-white px-5 font-semibold text-amber-700 text-sm transition-colors hover:bg-amber-50 sm:h-12 sm:text-base"
							>
								Ver endereco de retirada
							</Link>
						</div>
					</div>
				</section>

				<section className="rounded-2xl border border-amber-100 bg-white p-4 shadow-[0_14px_35px_-30px_rgba(15,23,42,0.5)] sm:p-5">
					<p className="font-semibold text-amber-700 text-sm">
						Retirada presencial:
					</p>
					<p className="mt-1 text-slate-700 text-sm leading-relaxed sm:text-base">
						R. Luis Coelho, 340 - Consolacao, Sao Paulo.
					</p>
				</section>

				<section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-[0_22px_55px_-42px_rgba(15,23,42,0.5)] sm:p-6">
					<div className="mb-2 col items-center gap-2 text-center sm:mb-4">
						<p className="font-semibold text-amber-700 text-sm uppercase tracking-wide">
							Catalogo
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							Pratica na Advocacia
						</h2>
					</div>
					<ProductCarouselRender
						categoryName="Prática na Advocacia"
						category={CategoryIds.BOOK_PRACT}
						cardVariant="showcase-layout"
					/>
				</section>

				<section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-[0_22px_55px_-42px_rgba(15,23,42,0.5)] sm:p-6">
					<div className="mb-2 col items-center gap-2 text-center sm:mb-4">
						<p className="font-semibold text-amber-700 text-sm uppercase tracking-wide">
							Colecoes
						</p>
						<h2 className="font-bold text-2xl text-slate-900 sm:text-3xl">
							Kits
						</h2>
					</div>
					<ProductCarouselRender
						categoryName="Kits"
						category={CategoryIds.BOOK_KITS}
						cardVariant="showcase-layout"
					/>
				</section>
			</div>
		</div>
	);
}
