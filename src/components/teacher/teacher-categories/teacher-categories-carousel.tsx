"use client";
import Autoscroll from "embla-carousel-auto-scroll";
import { TeacherCategoriesCard } from "@/components/teacher/teacher-categories/teacher-categories-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";

interface TeacherCategoriesCarouselProps {
	teachers: Teacher[];
}

const TeacherCategoriesCarousel = ({
	teachers,
}: TeacherCategoriesCarouselProps) => {
	return (
		<Carousel
			className="w-full select-none"
			plugins={[
				Autoscroll({
					active: true,
					stopOnMouseEnter: true,
					stopOnInteraction: false,
					speed: 0.5,
					startDelay: 1,
				}),
			]}
			opts={{
				dragFree: false,
				align: "center",
				skipSnaps: true,
				watchDrag: false,
				loop: true,
			}}
		>
			<CarouselContent>
				{teachers.map((item) => (
					<CarouselItem
						key={item.TeacherId}
						className="basis-auto p-1"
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

export { TeacherCategoriesCarousel, type TeacherCategoriesCarouselProps };
