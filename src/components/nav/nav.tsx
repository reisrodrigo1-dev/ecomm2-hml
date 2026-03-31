import { Logo } from "../../../public/logo";
import { SearchBar } from "../header/search-bar";
import { NavButtons } from "./nav-buttons";
import { NavLinks } from "@/components/nav/nav-links";
import serviceSession from "@/services/service-session";

const Nav = async () => {
	const session = await serviceSession();
	return (
		<nav className="sticky top-0 flex w-full flex-row-reverse items-center justify-between gap-10 px-10 text-white 2xl:max-w-455">
			<NavButtons user={session?.user as User} />
			<SearchBar />
			<NavLinks user={session?.user as User} />
			<Logo invert />
		</nav>
	);
};

export { Nav };
