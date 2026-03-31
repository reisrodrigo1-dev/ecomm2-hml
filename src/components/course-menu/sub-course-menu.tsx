"use client";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr";
import { SubCourseCard } from "@/components/course-menu/sub-course-card";

const SubCourseMenu = ({
	isError,
	courses,
	error,
	isLoading,
}: {
	isError: boolean;
	error: Error | null;
	isLoading: boolean;
	courses: Course[] | undefined;
}) => {
	return (
		<div>
			{isError && error?.message}
			{isLoading && (
				<SpinnerGapIcon
					className="animate-spin"
					size={20}
				/>
			)}
			{courses?.map((item, i) => (
				<SubCourseCard
					key={item.id}
					item={item}
					index={i}
				/>
			))}
		</div>
	);
};

export { SubCourseMenu };
