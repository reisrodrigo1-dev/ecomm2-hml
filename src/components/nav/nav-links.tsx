import { CourseMenu } from "../course-menu/course-menu";
import { auth } from "@/auth";
import { ActiveLink } from "@/components/special/active-link";
import { EventButton } from "@/components/special/event-button";
import { headerLinks } from "@/constants/header-links-data";
import { cn } from "@/lib/utils";

const NavLinks = async () => {
	const session = await auth();
	return (
		<ul className="flex w-150 items-center gap-4 text-nowrap font-medium text-sm transition-all duration-400 peer-focus-within:pointer-events-none peer-focus-within:w-0 peer-focus-within:opacity-0">
			<EventButton />
			<CourseMenu />
			{headerLinks.map(
				(item) =>
					!item.isDeactive && (
						<li key={item.id}>
							<ActiveLink
								className={cn(item.bold && "font-black")}
								hasUnderline
								href={item.link}
								prefetch
								target={item.target}
							>
								{item.text}
							</ActiveLink>
						</li>
					),
			)}
			{session?.user.Role === "ADMIN" && (
				<ActiveLink
					className="font-semibold text-red-600"
					hasUnderline
					href={"/admin"}
				>
					ADMIN
				</ActiveLink>
			)}
		</ul>
	);
};

export { NavLinks };
