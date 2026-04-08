"use client";
import { useState } from "react";
import sanitize from "sanitize-html";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductAboutProps {
	description: string;
	darkMode?: boolean;
}

const ProductAbout = ({
	description,
	darkMode = false,
}: ProductAboutProps) => {
	const sanitized = sanitize(description);
	const [completeAbout, setCompleteAbout] = useState(false);

	return (
		<article className="col gap-6 text-wrap md:max-w-162.5">
			<h2
				className={cn(
					"text-center font-extrabold text-3xl md:text-start",
					darkMode ? "text-slate-100" : "text-slate-900",
				)}
			>
				Sobre o curso
			</h2>
			<div className="col gap-2">
				<div
					// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
					dangerouslySetInnerHTML={{ __html: sanitized }}
					suppressHydrationWarning
					className={cn(
						darkMode
							? "[&_a]:text-sky-300 [&_a]:underline [&_a]:hover:text-sky-200 text-slate-300 leading-relaxed text-ellipsis line-clamp-20"
							: "[&_a]:text-blue-800 [&_a]:underline [&_a]:hover:text-blue-950 text-slate-700 leading-relaxed text-ellipsis line-clamp-20",
						completeAbout && "line-clamp-none",
					)}
				/>
				<Button
					className={cn(
						"w-max p-0 font-bold text-base",
						darkMode ? "text-slate-100 hover:text-slate-200" : "",
					)}
					onClick={() => setCompleteAbout(!completeAbout)}
					variant={"link"}
				>
					{!completeAbout ? "Ver mais" : "Ver menos"}
				</Button>
			</div>
		</article>
	);
};

export { ProductAbout, type ProductAboutProps };
