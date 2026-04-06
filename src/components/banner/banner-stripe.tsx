import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { db } from "@/db";
import { BLOB_URL } from "@/env/client";

const BannerStripe = async () => {
	const res = await db.query.stripeTable.findFirst({
		orderBy: (item, { desc }) => [desc(item.id)],
	});

	if (!res?.imageUrl) return null;

	const imageSrc = res.imageUrl.startsWith("http")
		? res.imageUrl
		: BLOB_URL
			? `${BLOB_URL}/${res.imageUrl}`
			: null;

	if (!imageSrc) return null;

	return (
		<Link
			href={res?.url ?? "/"}
			target="_blank"
			className="relative flex h-max w-full max-w-112.5 md:max-w-460"
		>
			<AspectRatio ratio={11.22}>
				<Image
					alt={res.campaignName ?? "Mini Banner"}
					src={imageSrc}
					fill
					unoptimized
				/>
			</AspectRatio>
		</Link>
	);
};

export { BannerStripe };
