"use client";
import Autoscroll from "embla-carousel-auto-scroll";
import { TeacherCategoriesCard } from "@/components/teacher/teacher-categories/teacher-categories-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";

interface TeachersCarouselProps {
	teachers: Teacher[];
}

const TeachersCarousel = ({
	teachers,
}: TeachersCarouselProps) => {
	return (
		<Carousel
			className="w-full select-none"
			plugins={[
				Autoscroll({
					active: true,
					stopOnMouseEnter: true,
					stopOnInteraction: false,
					speed: 2,
					startDelay: 1,
					direction: "forward",
				}),
			]}
			opts={{
				dragFree: false,
				align: "start",
				skipSnaps: true,
				watchDrag: false,
				loop: true,
			}}
		>
			<CarouselContent className="-ml-0 gap-0">
				{teachers.map((item) => (
					<CarouselItem
						key={item.TeacherId}
						className="basis-[20%] pl-0 p-0"
					>
						<TeacherCategoriesCard
							key={item.TeacherId}
							{...item}
						/>
					</CarouselItem>
				))}
			</CarouselContent>
		</Carousel>
	);
};

export { TeachersCarousel, type TeachersCarouselProps };