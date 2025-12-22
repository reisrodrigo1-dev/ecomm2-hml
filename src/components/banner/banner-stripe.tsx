import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const BannerStripe = async () => {
	const url = "https://www.youtube.com/playlist?list=PLT4MVOUvZvO3P00Ah_gitm56wG-MimP3U";
	const image = "/tripa/TRIPA mapas.png";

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
