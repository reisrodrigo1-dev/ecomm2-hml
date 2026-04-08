import { VerifiedIcon } from "lucide-react";
import { parseAttributes } from "@/lib/utils";

interface CourseAttributesProps {
	attributes: Pick<Product, "ProductEcommerceAttributes">[] | JSON | string;
}

const CourseAttributes = ({ attributes }: CourseAttributesProps) => {
	const parsedAttributes = parseAttributes(attributes as string);

	if (!parsedAttributes.length) return null;

	return (
		<div className="grid w-full gap-3 rounded-2xl border border-slate-200 bg-slate-50/40 p-4 md:grid-cols-2 lg:grid-cols-3">
			{parsedAttributes.map((item, i) => (
				<div
					key={i + item.title}
					className="col h-full min-h-32 items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-center"
				>
					<VerifiedIcon className="text-accent-primary" />
					<div className="col items-center">
						<p className="font-black text-slate-900 text-xl">{item.title}</p>
						<p className="max-w-40 text-slate-600 text-sm">{item.value}</p>
					</div>
				</div>
			))}
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
