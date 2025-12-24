import sanitize from "sanitize-html";

interface ProductAboutProps {
	description: string;
}

const ProductAbout = async ({ description }: ProductAboutProps) => {
	const sanitized = sanitize(description);

	return (
		<article className="col gap-10 text-wrap md:max-w-162.5">
			<h2 className="text-center font-extrabold text-3xl text-muted-foreground md:text-start">
				Sobre o curso
			</h2>
			<div
				dangerouslySetInnerHTML={{ __html: sanitized }}
				suppressHydrationWarning
				className="[&_a]:text-blue-800 [&_a]:underline [&_a]:hover:text-blue-950"
			/>
		</article>
	);
};

export { ProductAbout, type ProductAboutProps };
