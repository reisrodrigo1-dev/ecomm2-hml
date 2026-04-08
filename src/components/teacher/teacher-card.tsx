"use client";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { TeacherCoordinatorBadge } from "@/components/teacher/teacher-coordinator-badge";
import { cn } from "@/lib/utils";

interface TeacherCardProps {
	teacher: Teacher;
	openOverView: boolean;
	IsCoordinator?: boolean;
	color?: string;
	className?: string;
}

const TeacherCard = ({
	teacher,
	IsCoordinator,
	color,
	className,
}: TeacherCardProps) => {
	const instagram = teacher.Instagram?.replace("@", "");
	const teacherPhoto = teacher.TeacherFormalPhotoFileUrl?.trim();
	const initial = teacher.Name?.trim()?.charAt(0)?.toUpperCase() || "P";
	const overview = teacher.ResumeOverview?.trim();

	return (
		<motion.article
			whileHover={{ y: -4, scale: 1.01 }}
			transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
			className={cn(
				"group relative isolate flex h-43 w-full items-center overflow-hidden rounded-xl border border-white/15 text-white shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)] transition-all duration-300 hover:shadow-[0_26px_55px_-34px_rgba(0,0,0,1)]",
				color,
				className,
			)}
		>
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_20%,rgba(255,255,255,0.18),transparent_48%)] opacity-80" />
			<div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/25 opacity-80" />

			<div className="relative z-10 flex w-full items-center gap-4 p-7">
				<picture className="relative overflow-hidden rounded-full ring-2 ring-white/25 ring-offset-2 ring-offset-transparent">
					{teacherPhoto ? (
						<Image
							width={92}
							height={92}
							alt={teacher.Name}
							src={teacherPhoto}
							className="size-[92px] object-cover transition-transform duration-300 group-hover:scale-105"
						/>
					) : (
						<div className="flex size-[92px] items-center justify-center bg-white/20 font-semibold text-2xl text-white">
							{initial}
						</div>
					)}
				</picture>

				<div className="col items-start gap-1.5">
					<h3 className="line-clamp-2 font-semibold text-[1.75rem] text-white leading-tight sm:text-2xl">
						{teacher.Name}
					</h3>
					{IsCoordinator && <TeacherCoordinatorBadge />}
				</div>
			</div>

			<div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-3 border-white/15 border-t bg-gradient-to-t from-black/75 via-black/45 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
				{overview && <p className="line-clamp-3 text-sm text-white/90">{overview}</p>}
				{instagram && (
					<Link
						target="_blank"
						href={`https://instagram.com/${instagram}`}
						className="mt-2 inline-flex w-max items-center gap-1 font-semibold text-sky-300 text-sm underline underline-offset-4"
					>
						@{instagram}
					</Link>
				)}
			</div>
		</motion.article>
	);
};

export { TeacherCard, type TeacherCardProps };
