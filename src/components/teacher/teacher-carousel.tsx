"use client";
import { TeacherCard } from "@/components/teacher/teacher-card";
import { colorMap } from "@/constants/products-data";

interface TeacherCarouselProps {
	data: { Teachers: Teacher[]; CoordinatorName?: string | null };
	ApiEcommerceFrontEndTypes: Product["ApiEcommerceFrontEndTypes"];
}

const TeacherCarousel = ({
	data,
	ApiEcommerceFrontEndTypes,
}: TeacherCarouselProps) => {
	const color =
		colorMap[ApiEcommerceFrontEndTypes].teacher ?? colorMap[0].teacher;

	const coordinator = data.CoordinatorName?.split(" ") || [];

	const formattedTeachers = data.Teachers.map((item) => {
		if (!coordinator.length) return item;

		const isCoordinator = coordinator.every((name) =>
			item.Name.toLowerCase().includes(name.toLowerCase()),
		);

		if (isCoordinator) return { ...item, IsCoordinator: true };

		return item;
	}).sort((a, b) => {
		const getPriority = (item: typeof a) => {
			if (item.IsCoordinator) return 0;
			if (item.Name.toLowerCase().includes("darlan")) return 1;
			if (item.Name.toLowerCase().includes("marco antonio")) return 2;
			return 3;
		};

		const pa = getPriority(a);
		const pb = getPriority(b);

		if (pa !== pb) return pa - pb;

		return a.Name.localeCompare(b.Name);
	});

	console.log(data.Teachers);

	return (
		<div className="flex max-w-290 flex-wrap gap-5">
			{formattedTeachers.map((item) => (
				<TeacherCard
					key={item.TeacherId}
					openOverView={false}
					teacher={item}
					color={color}
					IsCoordinator={item.IsCoordinator}
				/>
			))}
		</div>
	);
};

export { TeacherCarousel, type TeacherCarouselProps };
