/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: <Treated Content> */
import Image from "next/image";
import Link from "next/link";
import purify from "sanitize-html";
import { meuCursoLinks } from "@/constants/links";
import { cn } from "@/lib/utils";

interface BlogCardProps {
	image: string;
	title: string;
	content: string;
	link: string;
	type: "first" | "second";
	isDarkBackground?: boolean;
}

const FALLBACK_IMAGE = "/logos/meu_curso_logo.png";

const BlogCard = ({
	content,
	image,
	link,
	title,
	type,
	isDarkBackground,
}: BlogCardProps) => {
	const htmlPurified = purify(content);

	if (type === "first")
		return (
			<Link
				target="_blank"
				href={`${meuCursoLinks.blog}/${link}`}
				className={cn(
					"col h-full w-full max-w-225 items-center gap-10 rounded-xl p-0 pb-5 transition-all duration-200 hover:bg-accent-foreground/10 sm:p-5 xl:items-start",
				)}
			>
				<picture
					className={cn(
						"relative h-50 w-full overflow-hidden rounded-xl bg-neutral-300 shadow-black/20 shadow-md md:aspect-[3]",
					)}
				>
					<Image
						alt={title}
						src={image ?? FALLBACK_IMAGE}
						fill
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 33vw"
						loading="lazy"
						priority={false}
					/>
				</picture>
				<div className={cn("col flex gap-4 md:max-w-none")}>
					<h3
						className={cn(
							"break-keep font-bold text-lg text-muted-foreground leading-none lg:text-justify lg:text-2xl",
							isDarkBackground && "text-muted dark:text-muted-foreground",
						)}
					>
						{title}
					</h3>
					<span
						className={cn("text-justify", isDarkBackground && "text-white")}
						dangerouslySetInnerHTML={{ __html: htmlPurified }}
					/>
				</div>
			</Link>
		);

	if (type === "second")
		return (
			<Link
				target="_blank"
				href={`${meuCursoLinks.blog}/${link}`}
				className={cn(
					"col h-full w-full max-w-225 items-center gap-5 rounded-xl p-0 pb-5 transition-all duration-200 hover:bg-accent-foreground/10 sm:p-5 xl:max-w-187.5 xl:flex-row xl:items-start xl:p-0 2xl:max-w-225",
				)}
			>
				<picture
					className={cn(
						"relative h-50 w-full overflow-hidden rounded-xl bg-neutral-300 shadow-black/20 shadow-md md:m-5 2xl:max-w-150",
					)}
				>
					<Image
						alt={title}
						src={image ?? FALLBACK_IMAGE}
						fill
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 33vw"
						className={"object-cover object-center"}
						loading="lazy"
						priority={false}
					/>
				</picture>
				<div className={"col flex gap-4 sm:p-5 md:max-w-none xl:max-w-100"}>
					<h3
						className={cn(
							"break-keep font-bold text-lg text-muted-foreground leading-none lg:text-justify lg:text-2xl",
							isDarkBackground && "text-muted dark:text-muted-foreground",
						)}
					>
						{title}
					</h3>
					<span
						className={cn("text-justify", isDarkBackground && "text-white")}
						dangerouslySetInnerHTML={{ __html: htmlPurified }}
					/>
				</div>
			</Link>
		);
};

export { BlogCard, type BlogCardProps };
