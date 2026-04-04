"use client";
import Image from "next/image";
import Link from "next/link";
import { TeacherCoordinatorBadge } from "@/components/teacher/teacher-coordinator-badge";
import { cn } from "@/lib/utils";

interface TeacherCardProps {
	teacher: Teacher;
	openOverView: boolean;
	IsCoordinator?: boolean;
	color?: string;
}

const TeacherCard = ({ teacher, IsCoordinator, color }: TeacherCardProps) => {
	const instagram = teacher.Instagram?.replace("@", "");
	const teacherPhoto = teacher.TeacherFormalPhotoFileUrl?.trim();
	const initial = teacher.Name?.trim()?.charAt(0)?.toUpperCase() || "P";

	return (
		<div
			className={cn(
				"group relative flex h-45 w-120 items-center overflow-hidden rounded-lg border text-white transition-all duration-150",
				color,
			)}
		>
			<div className="absolute inset-0 z-20 flex flex-col gap-2 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
				<p className="line-clamp-6 text-ellipsis">{teacher.ResumeOverview}</p>
				{instagram && (
					<Link
						target="_blank"
						href={`https://instagram.com/${instagram}`}
						className="w-max font-semibold text-sky-300 underline dark:text-sky-300"
					>
						@{instagram}
					</Link>
				)}
			</div>

			<div className="flex w-full gap-5 p-10 opacity-100 transition-opacity duration-300 group-hover:opacity-0">
				<picture className="overflow-hidden rounded-full">
					{teacherPhoto ? (
						<Image
							width={100}
							height={100}
							alt={teacher.Name}
							src={teacherPhoto}
						/>
					) : (
						<div className="flex size-[100px] items-center justify-center bg-white/20 font-semibold text-2xl text-white">
							{initial}
						</div>
					)}
				</picture>
				<div className="col items-center pt-1">
					<h3 className="font-semibold text-xl">{teacher.Name}</h3>
					{IsCoordinator && <TeacherCoordinatorBadge />}
				</div>
			</div>
		</div>
	);
};

export { TeacherCard, type TeacherCardProps };
