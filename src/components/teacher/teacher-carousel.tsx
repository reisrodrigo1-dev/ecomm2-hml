"use client";
import { motion, type Variants } from "motion/react";
import { TeacherCard } from "@/components/teacher/teacher-card";
import { FrontendType } from "@/constants/categories-data";
import { colorMap } from "@/constants/products-data";

interface TeacherCarouselProps {
	data: { Teachers: Teacher[]; CoordinatorName?: string | null };
	ApiEcommerceFrontEndTypes: Product["ApiEcommerceFrontEndTypes"];
}

const TeacherCarousel = ({
	data,
	ApiEcommerceFrontEndTypes,
}: TeacherCarouselProps) => {
	const listVariants: Variants = {
		hidden: { opacity: 0 },
		show: {
			opacity: 1,
			transition: {
				staggerChildren: 0.08,
				delayChildren: 0.08,
			},
		},
	};

	const cardVariants: Variants = {
		hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
		show: {
			opacity: 1,
			y: 0,
			filter: "blur(0px)",
			transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
		},
	};

	const color =
		colorMap[ApiEcommerceFrontEndTypes]?.teacher ??
		colorMap[ApiEcommerceFrontEndTypes]?.gradient ??
		colorMap[0].teacher;

	const frontendType = Number(ApiEcommerceFrontEndTypes);

	const isPosContext =
		frontendType === FrontendType.POS ||
		frontendType === FrontendType.NEW_POS;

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

	return (
		<motion.div
			className="grid w-full max-w-290 grid-cols-1 gap-4 lg:grid-cols-2"
			variants={listVariants}
			initial="hidden"
			whileInView="show"
			viewport={{ once: true, amount: 0.2 }}
		>
			{formattedTeachers.map((item) => (
				<motion.div
					key={item.TeacherId}
					variants={cardVariants}
				>
					<TeacherCard
						openOverView={false}
						teacher={item}
						color={color}
						className={isPosContext ? "!border-0" : undefined}
						IsCoordinator={item.IsCoordinator}
					/>
				</motion.div>
			))}
		</motion.div>
	);
};

export { TeacherCarousel, type TeacherCarouselProps };
