import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ProductShowcase } from "@/components/product/product-showcase";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds } from "@/constants/categories-data";
import {
	buttonEventData,
	categoriesEvent,
} from "@/constants/events/events-data";

export const metadata: Metadata = {
	title: "Revisão Detona OAB",
};

export default function EventsPage() {
	notFound();
	return (
		<div className="col h-full min-h-screen w-full items-center bg-linear-to-br from-event-primary to-event-secondary">
			<BannerCarouselRender id={BannerId.EVENT} />
			<div className="contain col w-max items-center justify-center gap-10 py-10">
				<ProductShowcase
					textColor="text-white"
					mapItems={categoriesEvent}
					defaultValue={CategoryIds.OAB_EVENT.toString()}
				/>
				<Link
					target="_blank"
					href={buttonEventData.link}
					className="transitions flex w-full justify-center rounded bg-[#10BDC4] p-4 font-black text-3xl text-muted hover:brightness-90"
				>
					{buttonEventData.text}
				</Link>
			</div>
		</div>
	);
}
