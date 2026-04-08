import { StarIcon } from "@phosphor-icons/react/dist/ssr";

const TeacherCoordinatorBadge = () => {
	return (
		<span className="inline-flex items-center gap-1 rounded-md border border-white/25 bg-black/35 px-2 py-1 uppercase backdrop-blur-sm">
			<StarIcon
				weight="fill"
				className="size-3 fill-amber-300"
			/>
			<p className="font-semibold text-[10px] text-white tracking-wide">coordenador</p>
		</span>
	);
};

export { TeacherCoordinatorBadge };
