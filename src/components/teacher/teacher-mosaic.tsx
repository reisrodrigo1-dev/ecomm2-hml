import { ProfessorCard } from "@/components/teacher/professor-page/professor-card";
import { getProfessorList } from "@/services/service-professor";

const TeacherMosaic = async () => {
	const { data, message, ok } = await getProfessorList();

	const sortedProfessores = data?.sort((a, b) => a.Name.localeCompare(b.Name));

	return (
		<ul className="flex w-full flex-wrap justify-center gap-10 py-10">
			{!ok && <div>{message}</div>}
			{sortedProfessores?.map((item) => (
				<li
					key={item.Name}
					className="flex"
				>
					<ProfessorCard
						link={item.URL}
						img={item.BannerSmallURL}
						name={item.Name}
					/>
				</li>
			))}
		</ul>
	);
};

export { TeacherMosaic };
