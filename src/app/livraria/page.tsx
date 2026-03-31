import Link from "next/link";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { Button } from "@/components/ui/button";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds } from "@/constants/categories-data";
import { address } from "@/constants/help-data";

export default function LivrariaPage() {
	return (
		<div className="">
			<BannerCarouselRender id={BannerId.LIBRARY} />
			<div className="col w-full items-center justify-center pb-20">
				<Link
					href="https://meucurso.editorajuspodivm.com.br/"
					target="_blank"
					rel="noopener noreferrer"
					className="mt-8 flex w-full justify-center"
				>
					<Button
						className="h-12 font-bold text-base"
						variant="mc"
					>
						PARA RECEBER EM CASA, CLIQUE AQUI
					</Button>
				</Link>{" "}
				<h1 className="col py-20 text-center text-2xl">
					<span className="font-bold text-4xl text-accent-primary">AVISO!</span>
					<span>
						Os livros adquiridos em nosso site estão disponíveis exclusivamente
						para retirada em nossa unidade física.
					</span>
					<Link
						href={address.mapLink}
						className="font-bold text-accent-primary text-xl"
					>
						R. Luis Coelho, 340 - Consolação, São Paulo
					</Link>
					<span className="mt-4 font-semibold text-lg text-orange-600">
						⚠️ Retirada dos livros e kits disponível apenas a partir de janeiro
					</span>
				</h1>
				<div className="col gap-5">
					<ProductCarouselRender
						categoryName="Prática na Advocacia"
						category={CategoryIds.BOOK_PRACT}
					/>
					<ProductCarouselRender
						categoryName="Kits"
						category={CategoryIds.BOOK_KITS}
					/>
				</div>
			</div>
		</div>
	);
}
