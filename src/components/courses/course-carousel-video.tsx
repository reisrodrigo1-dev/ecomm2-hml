import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";

interface CourseCarouselVideoProps {
	videos: { id: number; img?: string; link: string }[];
	title?: string;
}

const CourseCarouselVideo = ({
	videos,
	title = "Por onde começar a preparação...",
}: CourseCarouselVideoProps) => {
	return (
		<div className="col items-center gap-10">
			<h3 className="text-center font-bold text-muted-foreground text-xl md:text-4xl">
				{title}
			</h3>
			<Carousel
				opts={{
					align: "start",
					skipSnaps: true,
				}}
				className="w-full max-w-312.5"
			>
				<CarouselContent>
					{videos.map((item) => (
						<CarouselItem
							key={item.id}
							className="group basis-1/1 md:basis-1/3"
						>
							<AspectRatio ratio={16 / 9}>
								<iframe
									className="h-57 w-101 rounded-xl"
									title="video"
									src={item.link}
								/>
							</AspectRatio>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselNext />
				<CarouselPrevious />
			</Carousel>
		</div>
	);
};

export { CourseCarouselVideo, type CourseCarouselVideoProps };
