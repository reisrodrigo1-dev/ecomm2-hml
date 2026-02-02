import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const BannerStripe = async () => {
	const url =
		"/https://lps.meucurso.com.br/semanaconcurso?_gl=1*2hvj49*_gcl_au*MTgyNTYwMzY0OS4xNzYzMTUwMjY5";
	const image = "/tripa/TRIPA.png";

	return (
		<Link
			href={url}
			target="_blank"
			className="relative flex h-max w-full max-w-112.5 md:max-w-460"
		>
			<AspectRatio ratio={11.22}>
				<Image
					alt={"campanha"}
					src={image}
					fill
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe };
